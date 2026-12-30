#!/usr/bin/env node
// Print the icon or screenshot files whose published copy is missing or
// different, one path per line, so the publish workflow uploads only those.
//
//   node scripts/changed-assets.mjs icons
//   node scripts/changed-assets.mjs screenshots
//
// The publisher lists R2 directly: getbb.app can answer with a static
// asset whose ETag differs from the bucket's single-part MD5. Local runs
// without Cloudflare credentials and custom origins use HEAD as before.
//
// Environment:
//   MARKETPLACE_ASSET_BASE_URL  where the bucket root is served; defaults to
//                               https://getbb.app/marketplace/v1/
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_BASE_URL = "https://getbb.app/marketplace/v1/";
const CONCURRENCY = 16;
const ICON_PATTERN = /\.(svg|png|webp)$/;

/** The files of one asset group with the bucket key each is published at. */
export function listAssets(root, group) {
  if (group === "icons") {
    const dir = join(root, "icons");
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((name) => ICON_PATTERN.test(name))
      .sort()
      .map((name) => ({ file: `icons/${name}`, key: `icons/${name}` }));
  }
  if (group === "screenshots") {
    const dir = join(root, "screenshots");
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => {
        const parent = entry.parentPath ?? entry.path;
        const file = relative(root, join(parent, entry.name))
          .split(sep)
          .join("/");
        return { file, key: `v2/${file}` };
      })
      .sort((left, right) => (left.file < right.file ? -1 : 1));
  }
  throw new Error(`unknown asset group "${group}"`);
}

async function isPublished(url, md5, fetchImpl) {
  try {
    const response = await fetchImpl(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return false;
    const etag = response.headers.get("etag") ?? "";
    return etag.replace(/^W\//, "").replaceAll('"', "") === md5;
  } catch {
    return false;
  }
}

async function bucketEtags({ accountId, token, prefix }, fetchImpl) {
  const url = new URL(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/r2/buckets/bb-marketplace/objects`,
  );
  url.searchParams.set("prefix", prefix);
  url.searchParams.set("per_page", "1000");
  const etags = new Map();
  for (;;) {
    const response = await fetchImpl(url, {
      headers: { authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`R2 list failed: HTTP ${response.status}`);
    const page = await response.json();
    if (!page.success || !Array.isArray(page.result)) throw new Error("Invalid R2 listing");
    for (const { key, etag } of page.result) etags.set(key, etag);
    const cursor = page.result_info?.cursor;
    if (!cursor) return etags;
    url.searchParams.set("cursor", cursor);
  }
}

/** The assets whose published copy is missing or has other content. */
export async function changedAssets(
  root,
  assets,
  { baseUrl = DEFAULT_BASE_URL, fetchImpl = fetch, bucket } = {},
) {
  const etags = bucket ? await bucketEtags(bucket, fetchImpl) : null;
  const base = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const changed = new Array(assets.length).fill(false);
  let next = 0;
  async function worker() {
    while (next < assets.length) {
      const index = next;
      next += 1;
      const { file, key } = assets[index];
      const md5 = createHash("md5")
        .update(readFileSync(join(root, file)))
        .digest("hex");
      if (etags) {
        changed[index] = etags.get(key) !== md5;
        continue;
      }
      const url = base + key.split("/").map(encodeURIComponent).join("/");
      changed[index] = !(await isPublished(url, md5, fetchImpl));
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return assets.filter((_, index) => changed[index]);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const assets = listAssets(root, process.argv[2]);
  const { CLOUDFLARE_ACCOUNT_ID: accountId, CLOUDFLARE_API_TOKEN: token,
    MARKETPLACE_ASSET_BASE_URL: baseUrl } = process.env;
  const prefix = process.argv[2] === "icons" ? "icons/" : "v2/screenshots/";
  const changed = await changedAssets(root, assets, {
    baseUrl: baseUrl || DEFAULT_BASE_URL,
    bucket: !baseUrl && accountId && token ? { accountId, token, prefix } : undefined,
  });
  console.error(
    `${changed.length} of ${assets.length} ${process.argv[2]} need an upload.`,
  );
  for (const { file } of changed) console.log(file);
}

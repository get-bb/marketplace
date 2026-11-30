Thanks for this submission! The BB community marketplace no longer takes new entries by pull request, so this pull request has been closed automatically.

Plugins now list themselves from their own GitHub repository or npm package, with no review queue. Follow the guide at **https://getbb.app/marketplace/publish**. In short:

1. In the plugin's `package.json`, add `bbMarketplace`. A `category` from [marketplace.base.json](https://github.com/get-bb/marketplace/blob/main/marketplace.base.json) is optional but recommended:
   ```json
   "bbMarketplace": { "category": "utilities", "screenshots": ["./screenshots/overview.png"] }
   ```
   Put a long description in `PLUGIN_OVERVIEW.md` beside `package.json`.
2. Opt in and release:
   - **GitHub:** add the topic `bb-plugin` to the repository, then push a release tag: `v1.2.3` for a plugin at the repository root, or `<directory name>/v1.2.3` for a plugin in a subdirectory listed in `.bb/plugins.json`.
   - **npm:** add `bb-plugin` to `keywords` and run `npm publish` (list the overview, icon, and screenshots in `files`).
3. The crawler picks up new releases automatically, usually within a few hours. Your plugin's verdict, with the reason if it was not listed, is in https://getbb.app/marketplace/v1/index/v1/report.json

Later releases update the listing automatically. Listings are not reviewed by BB. Details: https://github.com/get-bb/marketplace#get-listed

Open a fullscreen voice overlay or draggable floating mini player from any thread composer (`Cmd/Ctrl+Shift+V`) to hold real-time spoken conversations with your BB agents while every turn stays saved in the thread timeline.

## What you get

- **Composer button and floating mini player:** Launch fullscreen from any thread or new-thread composer, or click **Mini** / **Minimize to thread** to keep talking through a compact Liquid Glass floating widget while reading diffs and browsing code.
- **WebGL 3D iridescent audio orb:** Real-time GPU-rendered orb with smoothly drifting hues, audio-reactive wave ripples, and a synced compact 52px WebGL orb inside the mini player. Optional live captions stay hidden by default and toggle on in one click.
- **Hands-free VAD and barge-in interruption:** Switch cleanly between Hands-Free and Push-to-Talk, speak naturally without holding a button, or interrupt assistant playback mid-sentence.
- **Non-blocking background BB delegation:** In Gemini Live Hybrid mode, tasks taking longer than 3.5 seconds automatically move to a background status pill showing live tool activity (`Open thread` and `Stop`) while you keep talking.

## Voice engines

- **Instant Zero-Config:** Works right after install with BB built-in speech-to-text and browser Web Speech synthesis, requiring no API keys.
- **Gemini Live Hybrid:** Connects to Google Gemini Live (~0.4s native speech-to-speech) with sliding context window compression, session resumption rollover for long sessions, client-side silence gating, and background BB thread delegation.
- **Studio Cascade:** Talks directly to your thread's active model (Claude, Codex, Gemini, or any BB provider) with streaming speech-to-text and text-to-speech from OpenAI, ElevenLabs, Yandex SpeechKit v3, Google Cloud Chirp 3 HD, or a custom mix.

## Guided setup

Open **Settings -> Plugins -> BB Voice Buddy** to pick a mode preset, paste an optional API key with step-by-step links, choose a voice, and run a one-click audio or handshake test:

- Google AI Studio (Gemini Live): [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)
- OpenAI Platform: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- ElevenLabs: [https://elevenlabs.io/app/settings/api-keys](https://elevenlabs.io/app/settings/api-keys)
- Yandex Cloud Console: [https://console.yandex.cloud](https://console.yandex.cloud)
- Google Cloud APIs: [https://console.cloud.google.com/apis/library](https://console.cloud.google.com/apis/library)

## CLI commands

- `bb voice-buddy status` inspects effective engine, providers, key readiness, and active voice sessions.
- `bb voice-buddy config show`, `config set KEY VALUE`, and `config reset` manage voice preferences.
- `bb voice-buddy test --gemini-live` and `bb voice-buddy test --tts --provider NAME` verify cloud connectivity and latency.

## Requirements and privacy

- Microphone capture requires a secure browser or desktop context (`https://` or `localhost`) and microphone permission.
- Cloud speech engines require your own provider API keys and may incur provider usage charges.
- All API keys are stored only on the BB server in `0600` secret files and are never sent back to the browser.

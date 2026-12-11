# Nova — Your AI Workspace

Nova is a local-first, installable Android-friendly web app (PWA). Its interface, chats, projects, settings, and imported media are stored in the browser profile on the device. AI requests are sent directly from the browser to the provider whose API key you configured.

## What is included in this first build

- Chat interface with project selection and project-shared context across chats.
- Local chat/project persistence using browser storage.
- Free-first provider routing: Gemini first, then OpenRouter (or provider preference selected in Settings).
- OpenRouter's `openrouter/free` automatic free-model route and a free-model list picker.
- Optional Pexels video search using your own Pexels API key.
- Local media vault using IndexedDB.
- A first local video renderer that combines uploaded images/videos into a portrait WebM with simple zoom/fade styling and optional title overlay.
- Roblox Studio assistant for Luau scripts and Command Bar installer drafts.
- Local procedural WAV sound-effect generator.
- Custom prompt extensions, voice dictation, and system text-to-speech.
- Offline app shell through a service worker.

## Important limitations

1. **This is a PWA source build, not a precompiled APK.** Android Studio/SDK is not installed in the build environment, so no APK was compiled. See the Capacitor section below to package it as a native Android app.
2. **Free model access is provider-controlled.** Gemini free-tier model access and quota can change. OpenRouter free models have request limits and may be busy or unavailable. Nova retries the next configured provider when a request fails. It never silently switches to paid APIs.
3. Claude and ChatGPT consumer Free accounts cannot be embedded as free API providers. The Claude API currently has no self-serve free tier. Claude/OpenAI models may be available through a paid API route or provider, but this build is intentionally free-first.
4. API keys are stored locally in browser `localStorage`. This is convenient but not encrypted. Do not use this on a shared/untrusted device. Clearing browser data removes them.
5. The video renderer is an early local editor: visual-only WebM output, simple clip sequencing, zoom/fade and title overlay. It does not yet include a multitrack audio mixer, advanced keyframes, beat detection, or a full timeline UI. Imported source video audio is not mixed into this first export.
6. Pexels search is for licensed stock media. It does not automatically search for or download copyrighted anime/movie/TV character clips. Import media you have the right to use.
7. Roblox Studio itself runs on Windows/macOS, not Android. Nova can prepare code, map/model installers, and workflows on your phone; you still need a PC or Mac with Roblox Studio to paste/run/test them. Generated scripts are drafts and must be tested in Studio. No AI can guarantee a zero-error script.
8. Voice input depends on browser speech-recognition support and microphone permission. Text-to-speech uses the device/browser voice. This is push-to-talk dictation plus spoken replies, not a continuous full-duplex realtime voice model.

## Run a local preview

Requires Node.js 18+.

```bash
npm run serve
```

Open `http://localhost:4173` on the same computer. `python -m http.server 4173` also works for a quick preview.

## Install on Android

For installation from Chrome, the app must be served from an HTTPS origin (or localhost). The simplest path is to upload this folder to a static HTTPS host such as GitHub Pages or Cloudflare Pages, open the URL in Chrome on your Android phone, then choose **Install app** / **Add to Home screen**. The app shell then opens standalone and its app data stays in that device's browser storage. The hosting site serves only the app files; it does not receive your chats or API keys through this app.

To update after editing source files, redeploy the folder. The service worker caches the app shell; browser storage is separate and remains on the phone for that origin.

## Optional native Android APK with Capacitor

This project includes a Capacitor 9 configuration. On a computer with Node.js 24+ and Android Studio 2026.1.4+ installed:

```bash
npm install
npm run android:setup
npm run android:sync
npm run android:open
```

The `android:setup` and `android:sync` scripts copy the web app into the configured `www/` bundle before syncing. Then use Android Studio's **Build > Build Bundle(s) / APK(s) > Build APK(s)**. This packaging step needs a working Android SDK and Gradle installation. Re-run `npx cap sync android` after changing the web app.

## Configure free AI access

1. Create a Gemini API key in Google AI Studio and paste it into Nova > Settings.
2. Optionally create an OpenRouter key and paste it into Settings. Select `openrouter/free` for OpenRouter's free-model router, or refresh the model list to choose a specific free variant.
3. Leave routing on **Automatic · Gemini → OpenRouter**. When one provider returns an error/limit response, Nova tries the next configured provider.
4. Do not purchase credits or enable paid routes unless you intentionally choose to add paid capability in a future version.

Provider quota, free model availability, and terms can change. Always check the provider's current dashboard and terms. Google notes that content submitted on the free Gemini tier may be used to improve its products; consider this before sending sensitive content.

## Privacy and data

- Chats, settings, projects, memories, and extension prompts: browser localStorage.
- Uploaded video/image/audio files: browser IndexedDB.
- AI messages: sent directly to the configured AI provider over HTTPS.
- Pexels searches: sent to Pexels only after you use the search action.
- The service worker caches only the static app shell and does not cache AI API responses.
- Backup export contains chats, projects, and settings; imported media blobs are not included.

## Source layout

- `index.html` — app shell
- `styles.css` — responsive UI
- `app.js` — state, providers, features, and local renderer
- `manifest.webmanifest` — install metadata
- `sw.js` — offline shell cache
- `assets/` — Nova app icon artwork
- `capacitor.config.json` — optional native wrapper configuration

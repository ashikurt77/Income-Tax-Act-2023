# Bangladesh Income Tax Act, 2023 — Installable PWA

This build is a Progressive Web App (PWA). After it has been opened once from a secure HTTPS website and the service worker has finished caching the files, the app and its legal database/PDF can be used offline.

## Important: one-time hosting is required for the easiest Android experience

Android Chrome only allows installation of a PWA from HTTPS (or localhost). For launching the installed app without starting Termux, publish the contents of this `appdata` folder to a static HTTPS host. GitHub Pages is a free option.

## Publish with GitHub Pages

1. Create/sign in to a GitHub account and create a new **public** repository, e.g. `income-tax-act-2023`.
2. Upload **all files and folders inside this appdata folder** to the repository root. Keep `index.html`, `sections.json`, `pages.json`, `audit.json`, `manifest.webmanifest`, `service-worker.js`, `icons/`, and `Income Tax 2023.PDF` together.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site. Open the HTTPS URL it gives you on the Android phone.
6. Keep the page open while the first offline cache completes. The PDF and extracted text are several megabytes, so use Wi-Fi and allow a little time.
7. In Chrome, tap **⋮ → Install app** (or **Add to Home screen → Install**).
8. Open the new Income Tax Act icon. After the first successful cache, the app can work without internet.

## Local testing in Termux

From the folder containing `index.html`:

```bash
python -m http.server 8000
```

Open `http://127.0.0.1:8000`. Localhost is treated as a secure context, so service-worker installation works for testing. However, if the Termux server is stopped, the localhost URL is unavailable; use HTTPS hosting if you want to launch the installed app without Termux.

## Updating the app

When changing the app or its data, update `CACHE_NAME` in `service-worker.js` (for example, `income-tax-act-2023-v2`) so returning users receive the new cached files.

## Legal-content note

The extracted statutory text and automated validation retain the limitations described in `audit.json`. Offline availability does not mean the OCR/extraction has been legally certified. Verify provisions against the included source PDF before official use.

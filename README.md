# CareerPilot AI — genuinely free-first edition

This is a portable, local-first version of CareerPilot AI. It does not require a credit card, UPI, paid AI API, paid database, or paid app-store account.

## Included
- Responsive career dashboard and installable PWA.
- Local applications, referral contacts, resume storage and JSON backup/restore.
- Public Greenhouse and Lever job-board feed endpoint (Cloudflare Pages Function).
- LinkedIn user-directed people search and referral tracking (no scraping).
- Recruiter, follow-up, thank-you and referral email drafts; copy or open in the user's email app.
- Local AI integration with Ollama for resume review and interview preparation.
- Browser microphone transcription where supported.
- Optional Electron floating notes companion for Windows/macOS development.

## Important limits — no hidden paid dependencies
1. **Email:** This version drafts email and opens Gmail/Outlook via `mailto:`. It does not send through Gmail/Outlook APIs. True OAuth sending needs you to register a free developer app and configure OAuth credentials. Google may require app verification for public use and sensitive scopes.
2. **LinkedIn:** Discovery is performed on LinkedIn's own website. No API-based people search, scraping, automatic connection requests or messaging.
3. **Jobs:** Greenhouse and Lever public job feeds only. Add the employer's public board token/site name. There is no universal free job-board API.
4. **AI:** Ollama is free/open source, but uses your computer's CPU/RAM. Download one model locally. It may be slower on low-memory devices.
5. **Speech:** Browser Web Speech API support varies. It may use the browser/vendor speech service; this is not guaranteed offline. It listens to the microphone, not the meeting app's system audio.
6. **Desktop companion:** The included Electron shell is a floating notes panel, not a full live audio/screen capture assistant. Building signed installers and distributing them can involve certificates or paid developer programs. Do not use it to conceal recording or evade meeting policies.
7. **Mobile:** Install the PWA from the browser. Publishing native iOS apps to the App Store requires a paid Apple Developer membership; native Android Play publishing has a registration fee. The PWA avoids those costs.

## Deploy free with Cloudflare Pages (recommended)
The `/functions/api/jobs.js` function requires Cloudflare Pages Functions.

1. Create a GitHub account if you do not already have one. Create a **public** repository named `careerpilot-ai-free`.
2. Extract this ZIP and upload the files/folders to the repository root (not inside an extra nested folder). Commit the files.
3. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository.
5. Framework preset: **None**. Build command: leave blank. Build output directory: `/`.
6. Deploy. The app should load at the free `*.pages.dev` address.
7. No environment variables, API keys, billing account or card are needed for the included features.

Cloudflare's free plan has limits and its policies/pricing can change. Check the current plan before proceeding. If Cloudflare asks for payment details for an optional feature, do not enable that feature.

### GitHub Pages alternative
GitHub Pages can host the static PWA. Upload the contents of this folder to a repository and enable **Settings → Pages → Deploy from a branch → main → /(root)**.
The Cloudflare `/functions/api/jobs.js` file will not run on GitHub Pages. Use the employer career pages directly or add job links manually on GitHub Pages.

## Run locally
For a quick static preview, use Python's built-in server from this folder:
```bash
python -m http.server 8000
```
Open `http://localhost:8000`. The jobs API endpoint will not work in this simple server; use Cloudflare Pages for the public job feeds.

## Enable local AI with Ollama
1. Install Ollama from https://ollama.com/ (free).
2. In Terminal / PowerShell:
   ```bash
   ollama pull llama3.2
   ```
3. Start Ollama and open CareerPilot → Free setup. Keep the default model `llama3.2`.
4. For requests from your deployed Pages origin, configure Ollama to permit that origin. Ollama's browser access is controlled by `OLLAMA_ORIGINS`. For a local test, allow the exact local origin (for example `http://localhost:8000`). For a deployed site, add the exact `https://your-project.pages.dev` origin. Restart Ollama after changing the environment variable.
5. Do not use `*` for unrestricted origins on a computer that is exposed to untrusted networks. Keep Ollama bound to localhost.

If the browser blocks the connection, use the app's error message and check the Ollama documentation for the current OS-specific environment-variable instructions.

## Optional Electron desktop notes panel
The `desktop/` folder contains a small always-on-top notes panel shell. It is separate from the PWA.
1. Install Node.js LTS (free) from https://nodejs.org/.
2. In the `desktop` folder run:
   ```bash
   npm install
   npm start
   ```
3. For local Windows/macOS builds, run `npm run dist`. Signing/notarization and public distribution may require certificates or paid developer memberships.
4. This is a starter panel only. It does not record calls, capture system audio or provide a hidden interview overlay.

## Data and privacy
Your resume, contacts, jobs and applications stay in browser local storage. They are not uploaded to a CareerPilot server. Anyone using the same browser profile on the same device may be able to access them. Export a backup from **Free setup** and protect the downloaded JSON file.

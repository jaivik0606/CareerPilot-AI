# CareerPilot AI — GitHub Pages version

## Upload these files
Upload `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.webmanifest`, and `icon.svg` into the **root** of your GitHub repository. Keep the filenames exactly as shown.

## Enable GitHub Pages
1. Open your repository on GitHub.
2. Select **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`.
5. Click **Save** and wait for the Pages deployment to finish.
6. Open the Pages URL and hard-refresh with Ctrl+F5.

## Features
- Overview dashboard
- Job application tracker
- Referral contact list and LinkedIn search handoff
- Recruiter, follow-up, referral and thank-you email drafts
- Resume storage and optional local Ollama review
- Interview preparation and browser speech recognition
- Local JSON backup and restore
- Installable PWA / offline static assets

## Important limitations
- GitHub Pages is static hosting. It does not run Node, PHP, or `/api/jobs` backend routes.
- The job feed calls public Greenhouse and Lever endpoints from the browser. A provider may block cross-origin browser requests; if that happens, use the employer careers page or deploy a separate backend.
- Ollama is optional and runs on the visitor's own computer. It is not hosted by GitHub Pages. Browser CORS/origin settings may need to be configured. Never expose a private API key in frontend JavaScript.
- Application data is stored in the browser's local storage. Export a backup before clearing browser data or switching devices.
- This project does not submit job applications, send emails automatically, scrape LinkedIn, or record system audio.

## No build step
This version is plain HTML, CSS and JavaScript. Do not run `npm install` or upload a `dist` folder. GitHub Pages can serve the files directly from the repository root.

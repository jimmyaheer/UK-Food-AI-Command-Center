UK FOOD AI COMMAND CENTER - V1.1

WHAT IS INCLUDED
- Mobile-friendly dashboard / installable PWA
- Six workflow role cards
- Local task board
- Researcher interface for on-demand UK food news signals
- worker.js: optional Cloudflare Worker starter that fetches public Google News RSS results

IMPORTANT LIMITS
The GitHub Pages site is static. It cannot run a secure backend by itself. The Researcher button will not return live results until worker.js is deployed to a compatible HTTPS Worker and its URL is saved in the Research connection URL field.
The included Worker searches Google News RSS. It does NOT access TikTok/Instagram private data, prove virality, or provide platform view counts. Results are public news/search signals only. Review sources yourself.
No AI model is connected yet. This version does not auto-publish, message people, access accounts, or run background agents.

DEPLOYMENT NOTES
1. Keep the existing GitHub Pages repository public.
2. Upload the contents of this folder to the repository root and commit changes.
3. To enable the live Researcher, deploy worker.js as a Cloudflare Worker (check current account age/terms and ask a parent/guardian for help if required). Copy its HTTPS workers.dev URL into the Research connection URL field in the app and tap Save URL.
4. Test Research now. The app stores the endpoint only in this phone's local browser storage.

Files: index.html, styles.css, app.js, manifest.webmanifest, sw.js, icon.svg, README.txt, worker.js

# Rohit Das — Portfolio Website

Live-ready interactive portfolio for **Rohit Das, Senior Java Backend Developer** (Java, Spring Boot, Microservices, REST APIs). Static site, no build step — deploys as-is to GitHub Pages.

## Files
- `index.html` — single-page site (hero, about, skills filter, experience timeline, work cards + modal, services, contact)
- `styles.css` — dark navy/teal theme with light-mode toggle, responsive, accessible
- `script.js` — typing animation, counters, skill tabs, modal, copy-email, mailto form, scroll reveal
- `assets/profile.jpg` — profile photo
- `resume.pdf` — downloadable résumé
- `.nojekyll` — tells GitHub Pages to serve files as-is

## Deploy to GitHub Pages
1. Create a GitHub repository. For a root URL like `https://<username>.github.io/`, name the repo exactly `<username>.github.io`. Any other repo name works too, at `https://<username>.github.io/<repo>/`.
2. Push these files to the repo's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / (root) → Save.**
4. Wait ~1 minute, then open the Pages URL shown in Settings → Pages.
5. Update the canonical/OG URL in `index.html` if the final URL differs, and add the site link to LinkedIn (Featured + Contact info) and GitHub profile for SEO backlinks.

## Local preview
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Contact
- Email: rdsrdsrds8@gmail.com
- LinkedIn: https://www.linkedin.com/in/rohit-das-java-developer/

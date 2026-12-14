# SecureProfile

Personal portfolio website built for the Cybrexa Cybersecurity Internship
. Static, dependency-free, and designed around a
"security clearance dossier" visual theme.

**Live demo:** cybrexa-secure-profile.netlify.app

## Pages

| File           | Purpose                                            |
|----------------|-----------------------------------------------------|
| `index.html`   | Hero, headline, current project status              |
| `about.html`   | Education, experience, cybersecurity skills roadmap  |
| `skills.html`  | Animated skill meters across security & dev domains  |
| `contact.html` | Validated contact form (client-side, no backend)     |

## Stack

Plain HTML5, CSS3 (custom properties, CSS Grid), and vanilla JavaScript.
No frameworks, no build step, no dependencies. Fonts are loaded from
Google Fonts (Space Grotesk, IBM Plex Sans, JetBrains Mono).

## Running locally

No build step required — open `index.html` directly in a browser, or
serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

Built to deploy as-is on GitHub Pages or Netlify (static site, no build
command needed).

**GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root.

**Netlify:** Drag-and-drop the project folder, or connect the repo with
build command left blank and publish directory set to `/`.

## Security

See [SECURITY.md](./SECURITY.md) for XSS-prevention notes and other
practices applied in this codebase.

## Project structure

```
SecureProfile/
├── index.html
├── about.html
├── skills.html
├── contact.html
├── style.css
├── script.js
├── images/
│   ├── favicon.svg
│   └── avatar-placeholder.svg
├── SECURITY.md
└── README.md
```

---
Built as Project 1/4 for the Cybrexa Cybersecurity Internship Program.

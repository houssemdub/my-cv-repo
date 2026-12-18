# Mohamed Houssem Eddine SAIGHI — Interactive CV

A responsive, bilingual (**English / French**) web CV built with vanilla HTML, CSS, and JavaScript, deployed on **GitHub Pages**.

🌐 **Live Site**: https://houssemdub.github.io/my-cv-repo/

## Features

- **Bilingual Support (`EN` / `FR`)**: Instant switching between English and French with `localStorage` persistence.
- **Light & Dark Mode**: Automatic system preference detection with a manual toggle.
- **Direct PDF Download**: Dynamically links to the matching English or French PDF version of the CV.
- **Print-Friendly**: Dedicated `@media print` stylesheet for clean browser-to-PDF export.
- **Zero Build Step**: Pure static site deployed automatically via GitHub Actions.

## Project Structure

```text
.
├── .github/workflows/deploy.yml                 # GitHub Pages deployment workflow
├── .nojekyll                                    # Bypass Jekyll processing
├── index.html                                   # Main CV page
├── styles.css                                   # Responsive & print styles
├── app.js                                       # Bilingual CV data & UI logic
├── CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_EN.pdf
└── CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_FR.pdf
```

## Local Preview

Open `index.html` directly in your browser, or serve it locally:

```bash
python -m http.server 8000
```

## Deployment

Pushing to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml) to publish the site to GitHub Pages.

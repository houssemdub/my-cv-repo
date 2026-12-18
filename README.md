<p align="center">
  <img src="assets/logo.png" alt="HOUSSEM.dev Logo" width="110" />
</p>

<h1 align="center">Mohamed Houssem Eddine SAIGHI</h1>
<p align="center"><strong>Full-Stack Developer &amp; IT Infrastructure Engineer</strong></p>

<p align="center">
  <a href="https://houssemdub.github.io/my-cv-repo/"><strong>🌐 Live Interactive CV</strong></a>
</p>

---

A high-impact, bilingual (**English / French**) interactive resume built with vanilla HTML, CSS, and JavaScript, deployed on **GitHub Pages**.

## Highlights

- **Recruiter-First Hero & Spec Console**: Immediate value proposition paired with an interactive `Recruiter TL;DR` / `Core Stack` profile panel.
- **Proven Production Impact**: Quantified outcomes (`4h → 15m` provisioning, `-40%` manual work, `40+` unified intranet apps, `99.5%` SLA).
- **Interactive Case Studies**: Visual architecture flows (`Enterprise EDMS`, `EvoScrapper`, `WordPress Suite`) with technical deep-dive modals.
- **Filterable Technical Arsenal**: Filter capabilities across Backend & Systems, Web/CMS/OCR, and DevOps & Infrastructure.
- **Bilingual (`EN` / `FR`) & Dark/Light Mode**: Instant switching with `localStorage` persistence, one-click email copy, matching PDF downloads, and `@media print` support.

## Project Structure

```text
.
├── .github/workflows/deploy.yml                 # GitHub Pages deployment workflow
├── .nojekyll                                    # Bypass Jekyll processing
├── assets/
│   ├── logo.png                                 # Brand logo (256x256)
│   ├── favicon.png                              # Browser favicon (64x64)
│   └── apple-touch-icon.png                     # Touch icon (180x180)
├── index.html                                   # Semantic page structure & modal
├── styles.css                                   # Editorial dark/light design system & print styles
├── app.js                                       # Bilingual data, filters, spec tabs & modal logic
├── CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_EN.pdf
└── CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_FR.pdf
```

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

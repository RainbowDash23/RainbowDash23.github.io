# Jose Antonio Ayala Agudelo — Personal Portfolio

Production personal portfolio published on GitHub Pages at [https://rainbowdash23.github.io](https://rainbowdash23.github.io).

## Architecture

- **Semantic HTML5** (`index.html`) with strict `'self'` Content Security Policy, landmarks, skip link, and SEO/OpenGraph metadata.
- **Modular CSS3** (`css/tokens.css`, `css/styles.css`) featuring a WCAG 2.2 AA verified dark-only low-luminosity monochrome obsidian & satin-silver palette, persistent fixed background artwork with calibrated neutral scrim, semi-translucent concentric rounded containers, self-hosted variable WOFF2 fonts (`Plus Jakarta Sans` and `JetBrains Mono`), and reduced-motion compliance.
- **Vanilla ES6+ JavaScript** (`js/lang-init.js`, `js/config.js`, `js/i18n.js`, `js/projects.js`, `js/particles.js`, `js/main.js`) with safe DOM rendering (`createElement`, `textContent`, `replaceChildren` — zero `innerHTML`), full ES/EN bilingual switching, accessible project category filtering, subtle ambient constellation canvas, mobile drawer, and clipboard copy feedback.
- **Optimized Media & Public CVs**: Lightweight WebP screenshots and vector SVG previews under `assets/images/`, plus public sanitized PDFs under `assets/cv/`.

## Privacy & Security

- Zero personal phone numbers, national IDs, or local workstation paths in source files, metadata, or public PDFs.
- Strict CSP (`default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; object-src 'none'`).
- All external links enforce `target="_blank" rel="noopener noreferrer"`.
- Automated verification gate in `.github/workflows/deploy-pages.yml` before every GitHub Pages deployment.

## Local Preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Configuration

Public contact details, GitHub/LinkedIn URLs, and CV file paths are centralized in `js/config.js`.

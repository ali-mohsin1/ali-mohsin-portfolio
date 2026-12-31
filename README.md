# Ali Mohsin — Personal Portfolio

Arabic-first personal portfolio for an ERP & Business Solutions Engineer specializing in Odoo ERP.

## Project structure

- `index.html` — the main page and Arabic/English language switch.
- `css/style.css` — responsive layout, theme, and animations.
- `js/main.js` and `js/main-extra.js` — interactive site behavior. These two files are loaded in order from `index.html`; keep the script order unchanged.
- `js/analytics.js` — Google Analytics 4 and Vercel Web Analytics events.

## Stack

- Static HTML, CSS, and vanilla JavaScript.
- Arabic RTL by default, with an English language toggle.
- Inter and Noto Sans Arabic via Google Fonts.
- Responsive layout and reduced-motion support.

## Local preview

Run a static web server from the repository root, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Vercel deployment

Import this repository into Vercel and use the repository root as the Root Directory. It is a static site; no framework build step is required.

The existing production project and domain are:

- Vercel project: `ali-mohsin-portfolio`
- Production domain: https://www.ali-mohsin.site
- Production branch intended for automatic deployment: `main`

Once the existing Vercel project is connected to this repository, pushes to `main` can trigger production deployments.

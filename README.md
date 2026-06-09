# Cernova Frontend V1

Static, deployment-ready frontend prototype for Cernova.

## Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build check

```bash
npm run build
```

The build script syntax-checks the JavaScript server and frontend app.

## Editing map

- `styles.css`: design tokens, editorial layout, dashboard shell, responsive rules.
- `app.js`: demo data, shared components, page renderers, route table.
- `index.html`: deployment entry point.
- `_redirects` and `vercel.json`: SPA fallback for Netlify-style and Vercel-style static hosting.

# DHC Web3 — Frontend

This repository is the frontend for the DHC website built with React and Vite. It includes a small component-based app, client-side routing, and configuration for deploying to Cloudflare (via Wrangler). The project uses Tailwind for styles and Lucide for icons.

Key technologies

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React icons
- Cloudflare Wrangler (for preview & deploy)

Quick start

Install dependencies:

```bash
npm install
```

Run development server (Vite):

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview locally (build + Wrangler dev):

```bash
npm run preview
```

Deploy (build + Wrangler deploy):

```bash
npm run deploy
```

Linting

```bash
npm run lint
```

Project structure (important files)

- `index.html` — app entry
- `src/main.jsx` — React entry
- `src/App.jsx` — top-level app
- `src/pages/` — routed pages (Home, About, Projects, Contact, Services)
- `src/components/` — reusable components (Navigation, Footer, ProjectModal, etc.)
- `src/data/` — data used by the site (projects, contact details)
- `wrangler.jsonc` — Cloudflare Workers / Pages configuration
- `netlify.toml`, `vercel.json` — example deployment config for Netlify/Vercel (present but project is wired for Wrangler)

Notes

- The `preview` and `deploy` scripts use `wrangler` (see `wrangler.jsonc`) — ensure you have Wrangler configured and authenticated if deploying to Cloudflare.
- Tailwind is included as a dev dependency and configured via project styles.
- If you prefer Netlify or Vercel, configs are present (`netlify.toml`, `vercel.json`) and can be used instead of Wrangler.

Contributing

Open a PR with changes to `src/` and update this README if you add new scripts or deployment steps.

License

This repository does not include a license file. Add one if you intend to publish.

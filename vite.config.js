import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { cloudflare } from "@cloudflare/vite-plugin";

// Keep Miniflare's dev registry inside the project (.wrangler/, gitignored)
// instead of the global AppData\Roaming profile. This avoids EPERM file-lock /
// antivirus issues and clashes with other dev servers sharing the global registry.
process.env.MINIFLARE_REGISTRY_PATH ??= `${import.meta.dirname}\\.wrangler\\registry`

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
})
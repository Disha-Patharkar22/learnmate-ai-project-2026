import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import geminiHandler from './api/gemini.js'

/**
 * Serves /api/gemini locally during `npm run dev` without exposing GEMINI_API_KEY to the client.
 */
function localApiDevPlugin() {
  return {
    name: 'learnmate-local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
        process.env.GEMINI_API_KEY = env.GEMINI_API_KEY
      }
      if (env.GEMINI_MODEL && !process.env.GEMINI_MODEL) {
        process.env.GEMINI_MODEL = env.GEMINI_MODEL
      }

      server.middlewares.use('/api/gemini', async (req, res, next) => {
        if (!req.url || req.url === '/' || req.url.startsWith('/?')) {
          await geminiHandler(req, res)
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), localApiDevPlugin()],
})

import { existsSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Vite's public-file middleware only matches files, so directory URLs otherwise
// fall through to the React app instead of their standalone index.html pages.
function publicDirectoryIndexes(): Plugin {
  return {
    name: 'public-directory-indexes',
    configureServer(server) {
      if (!server.config.publicDir) return
      const publicDir = resolve(server.config.publicDir)

      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()

        const url = new URL(req.url, 'http://localhost')
        let pathname: string
        try {
          pathname = decodeURIComponent(url.pathname)
        } catch {
          return next()
        }
        const indexFile = resolve(publicDir, `.${pathname}`, 'index.html')
        if (!indexFile.startsWith(publicDir + sep) || !existsSync(indexFile)) return next()

        if (!url.pathname.endsWith('/')) {
          res.writeHead(302, { Location: `${url.pathname}/${url.search}` })
          res.end()
          return
        }

        req.url = `${url.pathname}index.html${url.search}`
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [publicDirectoryIndexes(), react()],
  base:  "/"
})

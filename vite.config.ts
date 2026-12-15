import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

import { seo } from './src/config/site'
import { generateSitemapXml, getBaseUrl } from './src/lib/seo'

// Vite config — https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Make VITE_SITE_URL from .env files visible to the sitemap/robots generator below.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  if (env.VITE_SITE_URL && !process.env.VITE_SITE_URL) process.env.VITE_SITE_URL = env.VITE_SITE_URL
  const emitSourcemaps = mode === 'development'

  return {
    base: '/',
    build: {
      sourcemap: emitSourcemaps ? 'inline' : false,
      minify: !emitSourcemaps,
    },
    plugins: [
      react(),
      tailwindcss(),
      dadcSitemap(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // Pre-bundle every React entry up front so a dependency discovered mid-session
    // (e.g. react-dom for createPortal) can't trigger a re-optimization that leaves
    // the browser with two React copies ("Invalid hook call" / null useState).
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    },
    server: {
      host: '0.0.0.0',
      port: parseInt(process.env.PORT || '8443'),
      strictPort: true,
    },
    preview: {
      host: '0.0.0.0',
      port: parseInt(process.env.PORT || '8443'),
    },
  }
})

/**
 * Serves dynamic sitemap.xml during development and compiles standards-compliant
 * sitemap.xml and robots.txt into dist/ upon build.
 */
function dadcSitemap(): Plugin {
  return {
    name: 'dadc-sitemap',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8')
          res.setHeader('Cache-Control', 'no-cache')
          res.end(generateSitemapXml())
          return
        }
        next()
      })
    },
    generateBundle() {
      // Until the real domain is set (VITE_SITE_URL), keep crawlers out and publish no sitemap.
      if (!seo.domain) {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nDisallow: /\n' })
        return
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: generateSitemapXml() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${getBaseUrl()}/sitemap.xml\n` })
    },
  }
}

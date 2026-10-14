import { createServer } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'

/**
 * Technical Sitemap & robots.txt generator.
 * Uses Vite SSR module loader to execute TypeScript SEO config without extra compilation tooling.
 */
async function generate() {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, watch: null },
    appType: 'custom',
  })

  try {
    const { generateSitemapXml, getBaseUrl, getSitemapEntries } = await server.ssrLoadModule('/src/lib/seo.ts')
    const xml = generateSitemapXml()
    const entries = getSitemapEntries()
    const baseUrl = getBaseUrl()

    const publicDir = path.resolve('public')
    await fs.mkdir(publicDir, { recursive: true })

    // Write public/sitemap.xml
    const sitemapPath = path.join(publicDir, 'sitemap.xml')
    await fs.writeFile(sitemapPath, xml, 'utf8')

    // Write public/robots.txt
    const robotsPath = path.join(publicDir, 'robots.txt')
    const robotsContent = `# DADC Dental Clinic — Robots Exclusion Protocol
User-agent: *
Allow: /

# Canonical XML Sitemap
Sitemap: ${baseUrl}/sitemap.xml
`
    await fs.writeFile(robotsPath, robotsContent, 'utf8')

    console.log(`[sitemap] Successfully wrote ${entries.length} URLs to ${sitemapPath}`)
    console.log(`[sitemap] Base URL: ${baseUrl}`)
    console.log(`[robots] Successfully updated ${robotsPath}`)
  } catch (error) {
    console.error('[sitemap] Failed to generate sitemap:', error)
    process.exit(1)
  } finally {
    await server.close()
  }
}

generate()

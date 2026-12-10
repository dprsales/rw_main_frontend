import fs from 'node:fs/promises'
import path from 'node:path'

/**
 * Writes dist/careers-roles.json: the open roles the careers page lists (CAREER_ROLES in
 * src/data/content.js). Admin reads it so HR can pick a role for a hiring poster and get the
 * location and strip line filled in from the same text visitors see. Public data only.
 */
export default function careersRolesJson() {
  let root = process.cwd()
  let outDir = 'dist'
  let failed = false
  return {
    name: 'rw-careers-roles-json',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = path.resolve(config.root, config.build.outDir)
    },
    buildEnd(error) {
      failed = Boolean(error)
    },
    async closeBundle() {
      if (failed) return
      const { createServer } = await import('vite')
      const server = await createServer({
        root,
        configFile: false,
        logLevel: 'silent',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      })
      try {
        const { CAREER_ROLES = [] } = await server.ssrLoadModule('/src/data/content.js')
        const roles = CAREER_ROLES.filter((role) => role?.title).map((role) => ({
          title: role.title,
          category: role.category || '',
          level: role.level || '',
          experience: role.experience || '',
          location: role.location || 'Hyderabad',
          description: role.description || '',
        }))
        const body = JSON.stringify({ updatedAt: new Date().toISOString(), roles }, null, 2)
        await fs.writeFile(path.join(outDir, 'careers-roles.json'), body)
        console.log(`[careers-roles] wrote ${roles.length} roles to careers-roles.json`)
      } finally {
        await server.close()
      }
    },
  }
}

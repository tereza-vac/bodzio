import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(rootDir, 'public')
const virtualId = 'virtual:public-manifest'
const resolvedVirtualId = `\0${virtualId}`

function listPublicFiles(folder: string): string[] {
  const dir = path.join(publicDir, folder)
  if (!fs.existsSync(dir)) {
    return []
  }

  return fs
    .readdirSync(dir)
    .filter((name) => !name.startsWith('.'))
    .sort()
}

function publicManifestPlugin(): Plugin {
  return {
    name: 'public-manifest',
    resolveId(id) {
      if (id === virtualId) {
        return resolvedVirtualId
      }
      return undefined
    },
    load(id) {
      if (id !== resolvedVirtualId) {
        return undefined
      }

      const manifest = {
        images: listPublicFiles('assets'),
        media: listPublicFiles('media'),
        lyrics: listPublicFiles('lyrics'),
      }

      return `export default ${JSON.stringify(manifest)}`
    },
    configureServer(server) {
      server.watcher.add(publicDir)
      server.watcher.on('all', (_event, file) => {
        if (!file.startsWith(publicDir)) {
          return
        }
        const mod = server.moduleGraph.getModuleById(resolvedVirtualId)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), publicManifestPlugin()],
})

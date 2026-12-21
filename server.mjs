import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('./dist', import.meta.url)))
const assetsDir = join(root, 'assets') + sep
const port = Number(process.env.PORT) || 8080

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
}

async function resolveFile(pathname) {
  const safePath = pathname.replace(/^\/+/, '')
  const candidate = resolve(join(root, safePath || 'index.html'))
  if (candidate !== root && !candidate.startsWith(root + sep)) return null

  const info = await stat(candidate).catch(() => null)
  if (info?.isFile()) return candidate

  // Rutas de la SPA (hash router) y assets inexistentes con extensión -> 404
  if (extname(safePath)) return null
  return join(root, 'index.html')
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost')
    let pathname
    try {
      pathname = decodeURIComponent(url.pathname)
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Solicitud inválida')
      return
    }

    const filePath = await resolveFile(pathname)
    if (!filePath) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('No encontrado')
      return
    }

    const data = await readFile(filePath)
    const ext = extname(filePath).toLowerCase()
    const headers = {
      'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    }
    if (filePath.startsWith(assetsDir)) {
      headers['Cache-Control'] = 'public, max-age=31536000, immutable'
    } else if (ext === '.html') {
      headers['Cache-Control'] = 'no-cache'
    }

    res.writeHead(200, headers)
    if (req.method === 'HEAD') res.end()
    else res.end(data)
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Error del servidor')
  }
})

server.listen(port, '0.0.0.0', () => {
  console.log(`NovaSystec web disponible en el puerto ${port}`)
})

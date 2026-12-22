// Serves build/client the way Vercel does: /fr opens fr/index.html, unknown addresses get 404.html,
// and text files are compressed, and assets are cached,
// so speed tests here are close to the real site.
// Usage: npm run preview  (after npm run build)
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { createGzip } from 'node:zlib'

const root = join(import.meta.dirname, '..', 'build', 'client')
const port = Number(process.env.PORT ?? 4173)

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
}

createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  if (pathname === '/') return redirect(response, '/fr')
  const file = await findFile(pathname)
  if (file) return send(response, 200, file)
  send(response, 404, join(root, '404.html'))
}).listen(port, () => console.log(`Preview on http://localhost:${port}`))

async function findFile(pathname) {
  const path = normalize(join(root, pathname))
  if (!path.startsWith(root)) return null
  for (const candidate of [path, join(path, 'index.html')]) {
    if (await isFile(candidate)) return candidate
  }
  return null
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

function send(response, status, file) {
  const contentType = contentTypes[extname(file)] ?? 'application/octet-stream'
  const headers = { 'Content-Type': contentType, 'Cache-Control': cacheControl(file) }
  const content = createReadStream(file)
  if (!isText(contentType)) {
    response.writeHead(status, headers)
    return content.pipe(response)
  }
  response.writeHead(status, { ...headers, 'Content-Encoding': 'gzip' })
  content.pipe(createGzip()).pipe(response)
}

// Same rule as vercel.json: files in assets/ have a hash in their name, so they never change.
function cacheControl(file) {
  return file.startsWith(join(root, 'assets')) ? 'public, max-age=31536000, immutable' : 'no-cache'
}

function isText(contentType) {
  return /text|xml/.test(contentType)
}

function redirect(response, location) {
  response.writeHead(307, { Location: location })
  response.end()
}

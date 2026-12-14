import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { actualizarTabla, marcaValida } from './clasificacion.js'

// Durante las pruebas, todos los navegadores del mismo servidor comparten la tabla.
function tablaLocal(servidor) {
  const archivo = '.netlify/saltos-local.json'
  servidor.middlewares.use('/.netlify/functions/clasificacion', async (req, res, next) => {
    try {
      if (!['GET', 'POST'].includes(req.method)) return res.writeHead(405).end()
      let cuerpo = ''
      for await (const parte of req) {
        cuerpo += parte
        if (cuerpo.length > 1024) return res.writeHead(413).end()
      }
      let tabla = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : []
      if (req.method === 'POST') {
        let marca
        try { marca = JSON.parse(cuerpo) } catch { return res.writeHead(400).end() }
        if (!marcaValida(marca)) return res.writeHead(400).end()
        tabla = actualizarTabla(tabla, marca)
        mkdirSync('.netlify', { recursive: true })
        writeFileSync(archivo, JSON.stringify(tabla))
      }
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(tabla))
    } catch (error) {
      next(error)
    }
  })
}

export default {
  server: { watch: { ignored: ['**/.netlify/**'] } },
  plugins: [{ name: 'clasificacion-local', configureServer: tablaLocal, configurePreviewServer: tablaLocal }]
}

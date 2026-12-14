import { getStore } from '@netlify/blobs'
import { actualizarTabla, marcaValida } from '../../clasificacion.js'

export default async function clasificacion(request) {
  if (!['GET', 'POST'].includes(request.method)) return new Response(null, { status: 405 })
  const guardar = request.method === 'POST'
  const marca = guardar ? await request.json().catch(() => null) : null
  if (guardar && !marcaValida(marca)) return new Response(null, { status: 400 })

  const almacen = getStore({ name: 'salta-el-bug', consistency: 'strong' })
  // Si coinciden dos partidas, releemos los resultados antes de guardar.
  for (let intento = 0; intento < 5; intento++) {
    const actual = await almacen.getWithMetadata('tabla', { type: 'json' })
    const tabla = actual?.data ?? []
    const nueva = guardar ? actualizarTabla(tabla, marca) : tabla
    if (nueva !== tabla) {
      const condicion = actual ? { onlyIfMatch: actual.etag } : { onlyIfNew: true }
      const resultado = await almacen.setJSON('tabla', nueva, condicion)
      if (!resultado.modified) continue
    }
    return Response.json(nueva, { headers: { 'Cache-Control': 'no-store' } })
  }
  return new Response(null, { status: 503 })
}

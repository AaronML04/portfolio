export function clave(nombre) {
  return nombre.trim().normalize().toLowerCase()
}

export function marcaValida(marca) {
  return typeof marca?.nombre === 'string' &&
    /^[\p{L}\p{N}_-]{1,16}$/u.test(marca.nombre) &&
    Number.isInteger(marca.puntos) && marca.puntos >= 0 && marca.puntos <= 99999
}

export function actualizarTabla(tabla, { nombre, puntos }) {
  const jugador = tabla.find(fila => clave(fila.nombre) === clave(nombre))
  if (jugador && jugador.puntos >= puntos) return tabla
  const otras = tabla.filter(fila => fila !== jugador)
  otras.push({ nombre: jugador?.nombre ?? nombre, puntos })
  return otras.sort((a, b) => b.puntos - a.puntos || a.nombre.localeCompare(b.nombre, 'es'))
}

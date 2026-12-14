import React from 'react'
import { clave } from '../clasificacion'

export default function Clasificacion({ tabla, nombre, refrescar }) {
  return <section className="clasificacion">
    <div className="barraJuego">
      <h3>Clasificación</h3>
      <button type="button" aria-label="Actualizar clasificación" onClick={refrescar}>↻</button>
    </div>
    {tabla.length === 0 ? <p>Aún no hay marcas. ¡Sé el primero!</p> :
      <ol>
        {tabla.map((fila, i) => (
          <li key={fila.nombre} className={clave(fila.nombre) === clave(nombre) ? 'miMarca' : ''}>
            <b>{['🥇', '🥈', '🥉'][i] || i + 1}</b>
            <strong>{fila.nombre}</strong>
            <b>{fila.puntos} pts</b>
          </li>
        ))}
      </ol>
    }
  </section>
}

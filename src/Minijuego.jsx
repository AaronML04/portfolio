import React, { useEffect, useRef, useState } from 'react'
import { dibujar } from './escenario'
import './minijuego.css'

export default function Minijuego({ cerrar }) {
  const accion = useRef(null)
  const ventana = useRef(null)
  const pantalla = useRef(null)
  const [estado, setEstado] = useState('inicio')
  const [puntos, setPuntos] = useState(0)

  useEffect(() => {
    ventana.current.showModal()
    const canvas = pantalla.current
    const lapiz = canvas.getContext('2d')
    let jugando = false
    let altura = 0
    let impulso = 0
    let enemigo = 320
    let distancia = 0
    let marcador = 0
    let anterior = 0
    let animacion

    function saltar() {
      if (!jugando) {
        canvas.focus()
        jugando = true
        marcador = 0
        altura = 0
        enemigo = 320
        anterior = 0
        setPuntos(0)
        setEstado('jugando')
        animacion = requestAnimationFrame(actualizar)
      }
      // Solo se puede saltar desde el suelo.
      if (altura === 0) impulso = 335
    }

    function teclado(evento) {
      if (evento.target.closest('input, button')) return
      if (evento.code === 'Space' || evento.code === 'ArrowUp') {
        evento.preventDefault()
        if (!evento.repeat) saltar()
      }
    }

    function actualizar(tiempo) {
      // Usamos segundos para que el juego vaya igual en distintas pantallas.
      const segundos = anterior ? Math.min((tiempo - anterior) / 1000, 0.04) : 0
      anterior = tiempo
      const avance = Math.min(155 + marcador * 7, 300) * segundos
      distancia += avance
      enemigo -= avance
      impulso -= 900 * segundos
      altura = Math.max(0, altura + impulso * segundos)

      dibujar(lapiz, altura, enemigo, distancia)

      // El ordenador ocupa la zona horizontal entre 40 y 64.
      if (enemigo < 62 && enemigo + 18 > 42 && altura < 16) {
        jugando = false
        setEstado('fin')
        return
      }

      if (enemigo < -24) {
        marcador++
        setPuntos(marcador)
        enemigo = 370 + Math.random() * 65
      }
      animacion = requestAnimationFrame(actualizar)
    }

    dibujar(lapiz, altura, enemigo, distancia)
    canvas.focus()
    accion.current = saltar
    window.addEventListener('keydown', teclado)
    return () => {
      cancelAnimationFrame(animacion)
      window.removeEventListener('keydown', teclado)
    }
  }, [])

  return (
    <dialog className="juego" ref={ventana} onCancel={cerrar} aria-labelledby="tituloJuego">
      <div className="barraJuego">
        <h2 id="tituloJuego">Salta el bug</h2>
        <button onClick={cerrar} aria-label="Cerrar juego">×</button>
      </div>
      <div className="barraJuego">
        <b>Puntos: {puntos}</b>
      </div>
      <canvas onClick={() => accion.current()} ref={pantalla} width="360" height="144" tabIndex="0"
        aria-label="Salta los bichos con la barra espaciadora o tocando el escenario" />
      <p role="status">{estado === 'fin' ? '¡Fin de la partida!' :
        'Pulsa espacio, ↑ o toca el escenario para saltar.'}</p>
      {estado !== 'jugando' && (
        <button className="boton" onClick={() => accion.current()}>
          {estado === 'inicio' ? 'Jugar' : 'Volver a jugar'}
        </button>
      )}
    </dialog>
  )
}

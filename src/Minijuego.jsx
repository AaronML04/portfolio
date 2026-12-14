import React, { useEffect, useRef, useState } from 'react'
import { dibujar } from './escenario'
import Clasificacion from './Clasificacion'
import { clave, marcaValida } from '../clasificacion'
import './minijuego.css'

export default function Minijuego({ cerrar }) {
  const accion = useRef(null)
  const ventana = useRef(null)
  const pantalla = useRef(null)
  const [estado, setEstado] = useState('inicio')
  const [puntos, setPuntos] = useState(0)
  const [nombre, setNombre] = useState(() => localStorage.getItem('aliasSaltos') || '')
  const [tabla, setTabla] = useState([])
  const [error, setError] = useState('')
  const entrada = useRef(null)
  const peticion = useRef(0)
  const record = Math.max(
    tabla.find(fila => clave(fila.nombre) === clave(nombre))?.puntos ?? 0,
    Number(localStorage.getItem('saltos:' + clave(nombre))) || 0
  )

  function guardarRecord(jugador, puntos) {
    const id = 'saltos:' + clave(jugador)
    const mejor = Math.max(puntos, Number(localStorage.getItem(id)) || 0)
    localStorage.setItem(id, mejor)
    guardarMarca({ nombre: jugador, puntos: mejor })
  }

  async function guardarMarca(marca) {
    const turno = ++peticion.current
    try {
      const respuesta = await fetch('/.netlify/functions/clasificacion', marca ? {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(marca),
        keepalive: true
      } : {})
      if (!respuesta.ok) throw Error()
      const filas = await respuesta.json()
      if (turno === peticion.current) {
        setTabla(filas)
        setError('')
      }
    } catch {
      if (turno === peticion.current) setError(marca ? 'Récord guardado en este navegador. Falta sincronizarlo.' : 'No se pudo cargar la clasificación.')
    }
  }

  useEffect(() => {
    ventana.current.showModal()
    guardarMarca()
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
    let jugador

    function saltar() {
      if (!jugando) {
        jugador = entrada.current.value.trim().normalize()
        if (!marcaValida({ nombre: jugador, puntos: 0 })) {
          entrada.current.focus()
          entrada.current.setCustomValidity('Escribe un alias de 1 a 16 letras, números o guiones, sin espacios.')
          entrada.current.reportValidity()
          return
        }
        canvas.focus()
        setNombre(jugador)
        localStorage.setItem('aliasSaltos', jugador)
        guardarRecord(jugador, 0)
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
        guardarRecord(jugador, marcador)
        return
      }

      if (enemigo < -24) {
        marcador++
        const id = 'saltos:' + clave(jugador)
        if (marcador > Number(localStorage.getItem(id))) localStorage.setItem(id, marcador)
        setPuntos(marcador)
        enemigo = 370 + Math.random() * 65
      }
      animacion = requestAnimationFrame(actualizar)
    }

    dibujar(lapiz, altura, enemigo, distancia)
    entrada.current.focus()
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
        <b>Récord: {record}</b>
      </div>
      <canvas onClick={() => accion.current()} ref={pantalla} width="360" height="144" tabIndex="0"
        aria-label="Salta los bichos con la barra espaciadora o tocando el escenario" />
      <p role="status">{estado === 'fin' ? '¡Fin de la partida! Has conseguido ' + puntos + ' puntos.' :
        'Pulsa espacio, ↑ o toca el escenario para saltar.'}</p>
      {error && <p role="alert">{error}</p>}
      {estado !== 'jugando' && (
        <>
          <form onSubmit={evento => { evento.preventDefault(); accion.current() }}>
            <label htmlFor="alias">Alias público</label>
            <input id="alias" ref={entrada} value={nombre} maxLength={16} required placeholder="Tu nombre"
              aria-describedby="avisoAlias"
              onChange={evento => {
                evento.target.setCustomValidity('')
                setNombre(evento.target.value)
              }} />
            <button className="boton">{estado === 'inicio' ? 'Jugar' : 'Volver a jugar'}</button>
          </form>
          <small id="avisoAlias">
            <b>⚠ Elige un alias propio.</b> No hay cuentas. Si usas el alias de otra persona, tu puntuación puede mejorar su récord.
          </small>
          <Clasificacion tabla={tabla} nombre={nombre} refrescar={() => {
            const alias = nombre.trim().normalize()
            const guardado = localStorage.getItem('saltos:' + clave(alias))
            if (guardado !== null && marcaValida({ nombre: alias, puntos: 0 })) guardarRecord(alias, 0)
            else guardarMarca()
          }} />
        </>
      )}
    </dialog>
  )
}

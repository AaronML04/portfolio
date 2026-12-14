import React, { useState } from 'react'
import Minijuego from './Minijuego'

export default function Inicio({ verProyectos }) {
  const [jugando, setJugando] = useState(false)
  return (
    <section className="inicio">
      <div>
        <strong>Desarrollador web</strong>
        <h1>Hola, soy <span>Aaron.</span></h1>
        <p>Estudio Desarrollo de Aplicaciones Web y formo parte de DigitalEvolution. Creo herramientas sencillas para estudiar, diseñar y organizar el día.</p>
        <button className="boton" onClick={verProyectos}>Ver mis proyectos →</button>
      </div>
      <button className="abrirJuego" onClick={() => setJugando(true)}>
        <img src="/ordenador.svg" alt="" />
        Jugar a Salta el bug ↗
      </button>
      {jugando && <Minijuego cerrar={() => setJugando(false)} />}
    </section>
  )
}

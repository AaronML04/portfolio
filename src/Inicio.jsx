import React from 'react'

export default function Inicio({ verProyectos }) {
  return (
    <section className="inicio">
      <div>
        <strong>Desarrollador web</strong>
        <h1>Hola, soy <span>Aaron.</span></h1>
        <p>Estudio Desarrollo de Aplicaciones Web y formo parte de DigitalEvolution. Creo herramientas sencillas para estudiar, diseñar y organizar el día.</p>
        <button className="boton" onClick={verProyectos}>Ver mis proyectos →</button>
      </div>
      <img src="/ordenador.svg" alt="" />
    </section>
  )
}

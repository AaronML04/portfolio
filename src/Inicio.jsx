import React from 'react'
import { Link } from 'react-router-dom'

export default function Inicio() {
  return (
    <section className="inicio">
      <div>
        <strong>Desarrollador web</strong>
        <h1>Hola, soy <span>Aaron.</span></h1>
        <p>Estudio Desarrollo de Aplicaciones Web y formo parte de DigitalEvolution. Creo herramientas sencillas para estudiar, diseñar y organizar el día.</p>
        <Link className="boton" to="/proyectos">Ver mis proyectos →</Link>
      </div>
      <img src="/ordenador.svg" alt="" />
    </section>
  )
}

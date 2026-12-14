import React from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import Inicio from './Inicio'
import Proyectos from './Proyectos'
import Contacto from './Contacto'
import Newsletter from './Newsletter'

export default function App() {
  return (
    <>
      <header>
        <strong>Aaron<span>.</span></strong>
        <nav>
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/proyectos">Proyectos</NavLink>
          <NavLink to="/contacto">Contacto</NavLink>
          <NavLink to="/newsletter">Newsletter</NavLink>
        </nav>
      </header>

      {/* Solo cambia la página central al pulsar una opción del menú. */}
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/newsletter" element={<Newsletter />} />
        </Routes>
      </main>

      <footer>
        DigitalEvolution S.A.
        <a href="https://github.com/AaronML04">GitHub ↗</a>
      </footer>
    </>
  )
}

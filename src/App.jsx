import React, { useState } from 'react'
import Inicio from './Inicio'
import Proyectos from './Proyectos'
import Contacto from './Contacto'
import Newsletter from './Newsletter'

export default function App() {
  // pagina guarda la sección visible. setPagina la cambia al pulsar un botón.
  const [pagina, setPagina] = useState('inicio')

  return (
    <>
      <header>
        <strong>Aaron<span>.</span></strong>
        <nav>
          <button onClick={() => setPagina('inicio')} aria-pressed={pagina === 'inicio'}>Inicio</button>
          <button onClick={() => setPagina('proyectos')} aria-pressed={pagina === 'proyectos'}>Proyectos</button>
          <button onClick={() => setPagina('contacto')} aria-pressed={pagina === 'contacto'}>Contacto</button>
          <button onClick={() => setPagina('newsletter')} aria-pressed={pagina === 'newsletter'}>Newsletter</button>
        </nav>
      </header>

      {/* Solo cambia la página central al pulsar una opción del menú. */}
      <main>
        {pagina === 'inicio' && <Inicio verProyectos={() => setPagina('proyectos')} />}
        {pagina === 'proyectos' && <Proyectos />}
        {pagina === 'contacto' && <Contacto />}
        {pagina === 'newsletter' && <Newsletter />}
      </main>

      <footer>
        DigitalEvolution S.A.
        <a href="https://github.com/AaronML04">GitHub ↗</a>
      </footer>
    </>
  )
}

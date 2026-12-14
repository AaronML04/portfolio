import React from 'react'

export default function Proyectos() {
  return (
    <section>
      <h1>Mis proyectos<span>.</span></h1>

      {/* Cada artículo presenta un proyecto y enlaza con su código. */}
      <article className="proyecto">
        <img src="/focus.png" alt="Temporizador de Focus listo para iniciar 25 minutos" />
        <div>
          <h2>Focus</h2>
          <p>Temporizador para estudiar en sesiones de 25 minutos.</p>
          <a href="https://github.com/AaronML04/focus">Ver Focus en GitHub ↗</a>
        </div>
      </article>

      <article className="proyecto">
        <img src="/croma.png" alt="Paleta inicial de Croma con cinco colores y sus códigos" />
        <div>
          <h2>Croma</h2>
          <p>Generador de paletas de cinco colores para diseñar páginas web.</p>
          <a href="https://github.com/AaronML04/croma">Ver Croma en GitHub ↗</a>
        </div>
      </article>

      <article className="proyecto">
        <img src="/tasklist.png" alt="Lista vacía de TaskList con el campo para añadir una tarea" />
        <div>
          <h2>TaskList</h2>
          <p>Lista de tareas que recuerda lo que tienes pendiente al cerrar el navegador.</p>
          <a href="https://github.com/AaronML04/tasklist">Ver TaskList en GitHub ↗</a>
        </div>
      </article>
    </section>
  )
}

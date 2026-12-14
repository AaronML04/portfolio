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

      <article className="proyecto">
        <img src="/cv-web.png" alt="Portada del currículum de Aaron con su foto y las secciones del CV" />
        <div>
          <h2>CV-WEB</h2>
          <p>Mi currículum interactivo con experiencia, estudios, idiomas y opción de descargarlo en PDF.</p>
          <a href="https://github.com/AaronML04/CV-WEB">Ver CV-WEB en GitHub ↗</a>
        </div>
      </article>

      <article className="proyecto">
        <div className="sin-captura">Vista previa pendiente</div>
        <div>
          <h2>Web comercial</h2>
          <p>Proyecto de clase en desarrollo. De momento he preparado la estructura inicial en HTML.</p>
          <a href="https://github.com/AaronML04/web-comercial">Ver Web comercial en GitHub ↗</a>
        </div>
      </article>
    </section>
  )
}

import React from 'react'

export default function Newsletter() {
  // En local evitamos enviar datos porque Netlify solo funciona al publicar.
  function comprobarEnvio(evento) {
    if (import.meta.env.DEV || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      evento.preventDefault()
      alert('Estás en la versión local. No se ha registrado tu correo.')
    }
  }

  return (
    <section>
      <h1>Newsletter<span>.</span></h1>
      <p>Cada mes comparto un proyecto y un consejo práctico de desarrollo web.</p>

      <form name="boletin" method="POST" action="/" onSubmit={comprobarEnvio}>
        <input type="hidden" name="form-name" value="boletin" />
        <label htmlFor="correo">Tu correo electrónico</label>
        <input id="correo" type="email" name="correo" placeholder="nombre@ejemplo.com" required />
        <button className="boton">Suscribirme</button>
      </form>

      <article>
        <h2>Ejemplo de boletín · Focus</h2>
        <p>¿Te cuesta empezar a estudiar? Elige una sola tarea y dedica 25 minutos a completarla con <a href="https://github.com/AaronML04/focus">Focus</a>.</p>
        <p>Consejo para tu web: usa botones para realizar acciones y enlaces para ir a otra página.</p>
      </article>
    </section>
  )
}

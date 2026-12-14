# Portfolio de Aaron

## Abrir la web

Abre la carpeta portfolio en Visual Studio Code. En Terminal → Nueva terminal, escribe `npm run dev` y abre la dirección que aparece. Si acabas de descomprimir el ZIP, instala primero Node.js 22.12 o posterior y ejecuta `npm ci`.

## Dónde cambiar cada cosa

- **src/Inicio.jsx** contiene la presentación.
- **src/Proyectos.jsx** contiene tres bloques de tipo article. Copia uno para añadir otro proyecto y cambia su nombre, descripción y enlace.
- **src/Contacto.jsx** muestra tu dirección y abre el programa de correo.
- **src/Newsletter.jsx** contiene la suscripción y un ejemplo de boletín.
- **src/App.jsx** usa `useState` para recordar qué sección muestra el menú. Al recargar se vuelve a Inicio.
- **src/main.jsx** arranca React.
- **src/estilos.css** controla colores, tamaños y distribución.

## Para completar el ejercicio cuando decidas publicar

1. Usa el correo del centro para tus cuentas de GitHub y Netlify. Crea un repositorio público vacío en GitHub. Desde la carpeta del proyecto ejecuta `git remote add origin URL_DEL_REPOSITORIO` sustituyendo la URL y después `git push -u origin main`. Si partes del ZIP, primero ejecuta `git init -b main`, `git add .` y `git commit -m "Portfolio inicial"`.
2. En Netlify importa ese repositorio desde GitHub y selecciona main. El archivo netlify.toml ya indica que debe ejecutar `npm run build` y publicar la carpeta dist. Cada vez que subas cambios a main se actualizará la web.
3. Activa la detección de formularios en Netlify Forms y vuelve a desplegar. La copia oculta en index.html permite detectar el formulario boletin. Prueba a suscribirte con tu correo y comprueba que aparece en Forms. En local el formulario solo muestra un aviso.
4. Cada mes redacta el boletín y envíalo a los suscriptores usando copia oculta para proteger sus direcciones. El envío es manual. Entrega los enlaces del repositorio y de la web publicada.

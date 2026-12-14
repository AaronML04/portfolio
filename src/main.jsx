import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './estilos.css'

// React coloca la web dentro del div llamado "root" de index.html.
createRoot(document.getElementById('root')).render(<App />)

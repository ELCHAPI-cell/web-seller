import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// En dist/ la página llega ya generada (prerender, aprendizaje 014) y este archivo se pide después del primer
// pintado (ver prerender.mjs). React monta encima el mismo contenido.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

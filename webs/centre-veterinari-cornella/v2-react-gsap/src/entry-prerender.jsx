// Solo para el build: genera el HTML de la página (portada incluida) para meterlo en dist/index.html.
// Así el móvil pinta lo principal sin esperar a React (aprendizaje 014). Lo usa prerender.mjs.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export const render = () => renderToString(<App />)

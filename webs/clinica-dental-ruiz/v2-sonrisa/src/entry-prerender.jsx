// Solo para el build: HTML de la página para meterlo en dist/index.html (aprendizaje 014). Lo usa scripts/prerender.mjs.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
export const render = () => renderToString(<App />)

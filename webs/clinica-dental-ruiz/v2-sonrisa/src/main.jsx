import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// En dist/ la página llega ya generada (prerender, aprendizajes 014 y 015): React la hidrata encima.
const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app)

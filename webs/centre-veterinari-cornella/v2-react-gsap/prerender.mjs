// Prerender (aprendizaje 014): mete en dist/index.html el HTML ya generado de la página.
// El navegador pinta la portada (y descubre la foto del equipo) antes de descargar y ejecutar React.
// Después React monta la página encima (createRoot) con el mismo contenido, y el 3D llega aún más tarde
// y solo en escritorio.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssr = resolve('dist-prerender/entry-prerender.js')
const { render } = await import(pathToFileURL(ssr).href)
const app = render()
const file = resolve('dist/index.html')
let html = readFileSync(file, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('No encuentro <div id="root"></div> en dist/index.html')

// 1) Rutas relativas, como el resto del build (base './'): el HTML generado sale con /assets/…
let body = app.replace(/(["\s,])\/assets\//g, '$1./assets/')
// 2) React ya añade la precarga de la foto con fetchPriority="high" (la de la portada): la paso al <head>.
const links = body.match(/<link rel="preload"[^>]*\/>/g) || []
for (const l of links) body = body.replace(l, '')
html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
if (links.length) html = html.replace('</title>', `</title>\n    ${links.join('\n    ')}`)
// 3) El JavaScript de la app se pide DESPUÉS de pintar la portada (no desde el <head> con prioridad alta):
//    en un móvil lento la portada ya generada sale sin esperar a descargar y ejecutar React.
const tag = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
if (!tag) throw new Error('No encuentro el <script type="module"> de Vite en dist/index.html')
html = html.replace(tag[0] + '\n', '').replace(tag[0], '')
// Arranca cuando el navegador confirma que ya ha PINTADO la foto de la portada (entrada LCP de esa imagen).
// Sin ese aviso (Safari, Firefox), al terminar de cargar la página. Por seguridad, a los 3 s arranca igual.
// Así React no sustituye la foto antes de que salga en pantalla.
const cargar = `<script>(function(){var h=0;function go(){if(h)return;h=1;var s=document.createElement('script');s.type='module';s.src='${tag[1]}';document.body.appendChild(s)}setTimeout(go,3000);var i=document.querySelector('img[fetchpriority=high]'),P=window.PerformanceObserver;if(i&&P&&(P.supportedEntryTypes||[]).indexOf('largest-contentful-paint')>-1){new P(function(l){l.getEntries().forEach(function(e){if(e.element===i)setTimeout(go,0)})}).observe({type:'largest-contentful-paint',buffered:true})}else if(document.readyState==='complete'){go()}else{addEventListener('load',go)}})()</script>`
html = html.replace('</body>', `  ${cargar}\n  </body>`)
writeFileSync(file, html)
rmSync(resolve('dist-prerender'), { recursive: true, force: true })
console.log(`prerender: ${Math.round(body.length / 1024)} KB de HTML en dist/index.html · precargas en <head>: ${links.length}`)

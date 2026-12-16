// Prerender (aprendizajes 014 y 015): mete en dist/index.html el HTML ya generado de la página y pide el JavaScript
// DESPUÉS de que el navegador confirme que ha pintado la imagen principal (img[fetchpriority=high]).
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('dist-prerender/entry-prerender.js')).href)
const file = resolve('dist/index.html')
let html = readFileSync(file, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('No encuentro <div id="root"></div> en dist/index.html')
let body = render().replace(/(["\s,])\/assets\//g, '$1./assets/')
const links = body.match(/<link rel="preload"[^>]*\/>/g) || []
for (const l of links) body = body.replace(l, '')
html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
if (links.length) html = html.replace('</title>', `</title>\n    ${links.join('\n    ')}`)
const tag = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
if (!tag) throw new Error('No encuentro el <script type="module"> de Vite en dist/index.html')
html = html.replace(tag[0] + '\n', '').replace(tag[0], '')
const cargar = `<script>(function(){var h=0;function go(){if(h)return;h=1;var s=document.createElement('script');s.type='module';s.src='${tag[1]}';document.body.appendChild(s)}setTimeout(go,3000);var i=document.querySelector('img[fetchpriority=high]'),P=window.PerformanceObserver;if(i&&P&&(P.supportedEntryTypes||[]).indexOf('largest-contentful-paint')>-1){new P(function(l){l.getEntries().forEach(function(e){if(e.element===i)setTimeout(go,0)})}).observe({type:'largest-contentful-paint',buffered:true})}else if(document.readyState==='complete'){go()}else{addEventListener('load',go)}})()</script>`
html = html.replace('</body>', `  ${cargar}\n  </body>`)
writeFileSync(file, html)
rmSync(resolve('dist-prerender'), { recursive: true, force: true })
console.log(`prerender: ${Math.round(body.length / 1024)} KB de HTML · precargas: ${links.length}`)

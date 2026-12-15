// Depois do build: coloca a página montada dentro do dist/index.html, junta os dados estruturados
// e pede ao navegador para baixar cedo a fonte principal. Roda com: node scripts/prerender.mjs
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const raizProjeto = resolve(import.meta.dirname, '..')
const dist = join(raizProjeto, 'dist')
const ssr = join(raizProjeto, 'dist-ssr')
const { render, dadosEstruturados } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)

let html = readFileSync(join(dist, 'index.html'), 'utf8')
const marcador = '<div id="raiz"></div>'
if (!html.includes(marcador)) throw new Error('Não achei <div id="raiz"></div> em dist/index.html')

const pagina = render()
html = html.replace(marcador, `<div id="raiz">${pagina}</div>`)

// JSON dentro de <script>: escapa "<" para nenhum texto fechar a tag sem querer
const json = dadosEstruturados().map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n    ')

const fonte = readdirSync(join(dist, 'assets')).find((f) => /schibsted-grotesk-latin-wght-normal.*\.woff2$/.test(f))
const preload = fonte ? `<link rel="preload" href="./assets/${fonte}" as="font" type="font/woff2" crossorigin />` : ''
html = html.replace('</head>', `    ${preload}\n    ${json}\n  </head>`)

writeFileSync(join(dist, 'index.html'), html)
rmSync(ssr, { recursive: true, force: true })
console.log(`Pré-renderização: ${Math.round(pagina.length / 1024)} KB de HTML, fonte ${fonte ?? 'não encontrada'}.`)

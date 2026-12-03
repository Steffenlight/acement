/* Writes dist/light.html: index.html with /light already rendered inside it
 * (speed pass 2026-12-03). See src/entry-server.tsx for why. Runs after both
 * builds in `npm run build`. vercel.json serves /light from this file.
 *
 * If the render fails, light.html is a plain copy of index.html, so /light
 * still works exactly as before (rendered in the browser). */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const out = path.join(dist, 'light.html')

try {
    const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'))
    const { render } = await import(path.resolve('dist-ssr/entry-server.js'))
    const html = await render('/light')

    // The page's own CSS and JS chunks, so the HTML is styled on arrival.
    const css = new Set(), js = new Set(), seen = new Set()
    const walk = key => {
        if (seen.has(key) || !manifest[key]) return
        seen.add(key)
        const c = manifest[key]
        if (!c.isEntry) js.add(c.file)
        ;(c.css || []).forEach(f => css.add(f))
        ;(c.imports || []).forEach(walk)
    }
    walk('src/product3/FullProductPage.tsx')
    if (!css.size) throw new Error('no CSS found for the /light chunk')

    // React puts preloads for ~10 small images (avatars, press logos) before
    // the markup. Dropped: they competed with the hero photo, which index.html
    // already preloads, and the <img> tags themselves are in the HTML.
    const at = html.search(/<!--\$-->|<div/)
    const body = html.slice(at)

    // Skip files index.html already links (the main CSS): a second link
    // without crossorigin made the browser fetch it twice.
    const head = [
        // The hero photo, as plain tags so the browser finds it while
        // reading the HTML (index.html's script adds the same two).
        '<link rel="preload" as="image" href="/images/light-hero-wide.webp" media="(min-width: 960px)" fetchpriority="high">',
        '<link rel="preload" as="image" href="/images/light-hero-v3-1000.webp" media="(max-width: 959px)" fetchpriority="high">',
        ...[...css].filter(f => !template.includes(`/${f}`)).map(f => `<link rel="stylesheet" crossorigin href="/${f}">`),
        ...[...js].filter(f => !template.includes(`/${f}`)).map(f => `<link rel="modulepreload" crossorigin href="/${f}">`),
        '<script>window.__LIGHT_SSR__=1</script>',
    ].join('\n        ')

    let page = template.replace('</head>', `        ${head}\n    </head>`)
    page = page.replace(/<body>/, `<body>${body}`)
    if (page === template || !page.includes('class="chakra-ui-light"')) throw new Error('template markers not found')
    fs.writeFileSync(out, page)
    console.log(`prerender: wrote dist/light.html (${Math.round(page.length / 1024)} KB, ${css.size} css, ${js.size} js)`)
} catch (e) {
    fs.writeFileSync(out, template)
    console.warn('prerender: FAILED, /light falls back to browser rendering:', e && e.stack || e)
}
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })

/* Build-time prerender of /light (speed pass 2026-12-03).
 *
 * The site renders in the browser, so a visitor saw nothing until ~250 KB of
 * script had downloaded and run; the hero image waited ~2.8s on a slow phone
 * even though it had already downloaded. scripts/prerender.mjs renders the
 * page here once per build and writes the HTML into dist/light.html, so the
 * page shows as soon as the HTML and CSS arrive. main.tsx then hydrates it
 * (attaches React to the existing HTML) instead of drawing it again.
 *
 * Same tree as main.tsx, with a StaticRouter in place of BrowserRouter. */
import React from 'react'
import { StaticRouter } from 'react-router-dom/server'
import { prerenderToNodeStream } from 'react-dom/static'
import { AppRoutes } from './App.tsx'

export async function render(url: string): Promise<string> {
    const errors: unknown[] = []
    const { prelude } = await prerenderToNodeStream(
        <React.StrictMode>
            <StaticRouter location={url}><AppRoutes /></StaticRouter>
        </React.StrictMode>,
        { onError(e) { errors.push(e) } }
    )
    if (errors.length) throw errors[0]
    let html = ''
    for await (const chunk of prelude) html += chunk
    return html
}

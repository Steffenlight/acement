import React, { useEffect, useId, useRef, useState } from 'react'

import '../stylesheets/trace-line.css'

/* A streak of light travelling round a button's edge, as on systemlabs.com.
 * Used by the home hero CTA and the footer's Get Started.
 *
 * Used by the home hero CTA, the footer's Get Started and /light-v3's
 * Get started.
 *
 * Measured in pixels rather than pathLength: iOS Safari doesn't scale dashes by
 * pathLength on a percentage-sized rect, so the old version didn't travel on
 * iPhones. The glow is an SVG filter on the streak itself, so line and glow are
 * painted together. As a CSS drop-shadow on the <svg> box, Safari repainted the
 * glow separately and it trailed behind the line. The parent needs
 * position: relative.
 */
/* Optional (2026-11-27): `radius` rounds the path for pill shapes (the
 * bonus card's FREE BONUS tag) and `compact` keeps the small glow on phones
 * so a tiny element isn't swamped. Defaults leave the buttons unchanged. */
function TraceLine({ radius = 0, compact = false }: { radius?: number; compact?: boolean } = {}) {
    const ref = useRef<SVGSVGElement>(null)
    const glowId = `trace-glow-${useId().replace(/:/g, '')}`
    const [box, setBox] = useState({ w: 0, h: 0, phone: false })

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const measure = () => {
            const r = el.getBoundingClientRect()
            const phone = window.matchMedia('(max-width: 767px)').matches
            setBox(b => (b.w === r.width && b.h === r.height && b.phone === phone ? b : { w: r.width, h: r.height, phone }))
        }
        measure()
        const ro = new ResizeObserver(measure)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    // The stroke is drawn just inside the edge, not centred on it: centred, half
    // of it overhung the button and the white box looked notched as the streak
    // turned each corner. Phones get a thicker, longer streak.
    const sw = box.phone && !compact ? 3 : compact ? 1.5 : 2
    const w = Math.max(0, box.w - sw)
    const h = Math.max(0, box.h - sw)
    const r = Math.min(radius, w / 2, h / 2)
    // Perimeter of a rounded rect: the straight sides plus four quarter arcs.
    const p = box.w > 0 ? 2 * (w + h) - (8 - 2 * Math.PI) * r : 0
    const dash = p * (compact ? 0.22 : box.phone ? 0.18 : 0.12)
    const style = { '--trace-p': `${p}px` } as React.CSSProperties
    // Three blurs stacked under the line, matching the old drop-shadow stack
    // (a CSS blur radius is twice an SVG stdDeviation). Phones glow wider.
    const big = box.phone && !compact
    const blurs = big ? [2, 6, 14] : [1, 2.5, 5]
    const pad = big ? 80 : 36

    return (
        <svg ref={ref} className={'trace-line'} aria-hidden={'true'} style={style}>
            {p > 0 && (
                <defs>
                    <filter
                        id={glowId}
                        filterUnits={'userSpaceOnUse'}
                        x={-pad}
                        y={-pad}
                        width={box.w + pad * 2}
                        height={box.h + pad * 2}
                    >
                        {blurs.map((d, i) => (
                            <feGaussianBlur key={i} in={'SourceGraphic'} stdDeviation={d} result={`b${i}`} />
                        ))}
                        <feMerge>
                            <feMergeNode in={'b2'} />
                            <feMergeNode in={'b2'} />
                            <feMergeNode in={'b1'} />
                            <feMergeNode in={'b0'} />
                            <feMergeNode in={'SourceGraphic'} />
                        </feMerge>
                    </filter>
                </defs>
            )}
            {p > 0 && (
                <rect
                    filter={`url(#${glowId})`}
                    x={sw / 2}
                    y={sw / 2}
                    width={w}
                    height={h}
                    rx={r}
                    ry={r}
                    strokeWidth={sw}
                    style={{ strokeDasharray: `${dash} ${p - dash}` }}
                />
            )}
        </svg>
    )
}

export default TraceLine

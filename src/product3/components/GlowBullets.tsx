import React, { useEffect, useRef, useState } from 'react'


/* The four buy-column bullets with one quick wave through them
 * (Steffen 2026-12-03). Each disc swells a little and its tick glows white,
 * one after the other with a wide overlap, so it reads as a single motion
 * (~1.2s in all). Same on phones and desktop: it plays once, the first time
 * the list is mostly in view. Reduced motion: plain ticks, no wave.
 *
 * Earlier the same day it was tied to scroll on phones with a joining line;
 * Steffen wanted it faster and as one animation instead.
 *
 * The disc is an HTML span (GPU scaling) and the glow a blurred copy of the
 * tick that only fades in and out, so the motion stays smooth. Keyframes and
 * the stagger: hero-seed.css (.glb-*), with each bullet's delay set from
 * --glb-i. */

function useRunOnce() {
    const ref = useRef<HTMLUListElement>(null)
    const [run, setRun] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return
            io.disconnect()
            setRun(true)
        }, { threshold: 0.8 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return { ref, run }
}


const TICK = 'M3.5 8.5l3 3 6-6.5'


/* "clinical study" in a bullet becomes an underlined button that opens the
 * study drawer (Steffen 2026-12-03), when onStudy is given. */
const STUDY = 'clinical study'

function Label({ text, onStudy, star = '' }: { text: string; onStudy?: () => void; star?: string }) {
    const at = onStudy ? text.indexOf(STUDY) : -1
    if (at < 0) return <>{text}{star}</>
    return (
        <>
            {text.slice(0, at)}
            <button type={'button'} className={'glb-study'} onClick={onStudy} aria-haspopup={'dialog'}>{STUDY}</button>
            {/* No asterisk on the study bullet (Steffen 2026-12-03): the link is the citation. */}
            {text.slice(at + STUDY.length)}
        </>
    )
}


function GlowBullets({ items, starFrom = 1, onStudy }: { items: string[]; starFrom?: number; onStudy?: () => void }) {
    const { ref, run } = useRunOnce()

    return (
        <ul ref={ref} className={`hs-benefits hs-benefits--lead glb${run ? ' glb--run' : ''}`}>
            {items.map((b, i) => (
                <li key={b} style={{ '--glb-i': i } as React.CSSProperties}>
                    <span className={'glb-dot'} aria-hidden={'true'}>
                        <svg viewBox={'0 0 16 16'}><path className={'glb-tick'} d={TICK} /></svg>
                        <svg viewBox={'0 0 16 16'} className={'glb-glow'}><path className={'glb-tick'} d={TICK} /></svg>
                    </span>
                    <span><Label text={b} onStudy={onStudy} star={i >= starFrom ? '*' : ''} /></span>
                </li>
            ))}
        </ul>
    )
}


export default GlowBullets

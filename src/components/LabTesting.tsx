import React, { useEffect, useRef, useState } from 'react'

import '../stylesheets/lab-testing.css'
import { useNear } from '../lib/useNear.ts'

// Black benefits band with a cursor crosshair, modelled on systemlabs.com.
// Only the centre figure is kept. Every line stays at "helps" or "supports":
// "burns belly fat" or "cuts X calories" would need a human trial behind it.

const TESTS = [
    { name: 'Calorie reduction', text: 'Helps you naturally eat less by turning down hunger and turning up fullness.' },
    { name: 'Visceral fat', text: 'Supports healthy levels of visceral fat, the deep belly fat that matters most for metabolic health.' },
    { name: 'Metabolic health', text: 'Supports healthy blood sugar and a metabolism that works with your body, not against it.' },
    { name: 'Body composition', text: 'Supports a leaner, stronger body as you eat less, so the change shows where it counts.' },
]

// Figures swap on every tab change, and the cursor label names whichever is on
// screen. Only the woman for now (2026-10-28); to bring the man back, re-add
// { src: '/videos/lab-figure-man.mp4', title: 'Body composition',
//   text: 'Supports a leaner, stronger body as you eat less.' } below.
const FIGURES = [
    { src: '/videos/lab-figure.mp4', title: 'Metabolic support', text: "Two tablets a day that work with your body's natural rhythm." },
]

const ROTATE_MS = 5000
const TICKS = 40

/* Spin swap (/light-v3, 2026-11-10): the woman and the glowing bottle from
 * the home page take turns, 2 s each. Both turn the same way.
 *
 * The bottle plays at its own speed (one turn in 3.96 s, a little quicker
 * than her 5 s) and every bottle turn starts at 1.75 s, just before the
 * LIGHT label comes round, so its 2 s always shows the label sweeping
 * across rather than the plain back. She keeps playing while hidden, so she
 * comes back further round each time. The bottle clip is greyscaled in
 * lab-testing.css to match her X-ray look; the figure box's lighten blend
 * drops its black ground. */
const SWAP_MS = 2000
const BOTTLE_START = 1.75

function SpinSwap({ near }: { near: boolean }) {
    const girl = useRef<HTMLVideoElement>(null)
    const bottle = useRef<HTMLVideoElement>(null)
    const [showBottle, setShowBottle] = useState(false)

    useEffect(() => {
        const g = girl.current, b = bottle.current
        if (!g || !b) return
        g.muted = true
        b.muted = true
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        g.play().catch(() => {})
        b.pause()
        b.currentTime = BOTTLE_START
        const id = window.setInterval(() => {
            setShowBottle(prev => {
                if (prev) {
                    b.pause()
                    b.currentTime = BOTTLE_START
                } else {
                    b.currentTime = BOTTLE_START
                    b.play().catch(() => {})
                }
                return !prev
            })
        }, SWAP_MS)
        return () => window.clearInterval(id)
    }, [])

    return (
        <>
            <video
                ref={girl}
                src={near ? '/videos/lab-figure.mp4' : undefined}
                className={showBottle ? undefined : 'lab-testing__figure-video--active'}
                loop
                muted
                playsInline
                autoPlay
            />
            <video
                ref={bottle}
                src={near ? '/videos/light-glow-spin.mp4' : undefined}
                className={'lab-testing__bottle' + (showBottle ? ' lab-testing__figure-video--active' : '')}
                muted
                playsInline
                preload={'auto'}
            />
        </>
    )
}

function Ruler({ side }: { side: 'left' | 'right' }) {
    return (
        <div className={`lab-testing__ruler lab-testing__ruler--${side}`}>
            <div className="lab-testing__ticks">
                {Array.from({ length: TICKS }, (_, i) => (
                    <div key={i} className={i % 5 === 0 ? 'lab-testing__tick lab-testing__tick--long' : 'lab-testing__tick'} />
                ))}
            </div>
        </div>
    )
}

// `light` (2026-11-24): paper-white version. The figure clips are negatives,
// so the CSS inverts them back to a normal black-and-white photo.
function LabTesting({ spinSwap = false, light = false }: { spinSwap?: boolean; light?: boolean } = {}) {
    const rootRef = useRef<HTMLElement>(null)
    const [active, setActive] = useState(0)
    const [cursor, setCursor] = useState<{ x: number, y: number } | null>(null)
    const [onFigure, setOnFigure] = useState(false)
    const figure = active % FIGURES.length
    // Clips load only once the section is near the screen (speed pass 2026-12-03).
    const near = useNear(rootRef)

    // Restarting the timer on every change keeps a click from being cut short.
    useEffect(() => {
        const id = window.setTimeout(() => setActive((i) => (i + 1) % TESTS.length), ROTATE_MS)
        return () => window.clearTimeout(id)
    }, [active])

    const onMove = (e: React.MouseEvent) => {
        const r = rootRef.current?.getBoundingClientRect()
        if (r) setCursor({ x: e.clientX - r.left, y: e.clientY - r.top })
    }

    return (
        <section ref={rootRef} className={light ? 'lab-testing lab-testing--light' : 'lab-testing'} onMouseMove={onMove} onMouseLeave={() => setCursor(null)}>
            <div className="lab-testing__frame">
                <Ruler side="left" />
                <Ruler side="right" />
            </div>

            <div
                className="lab-testing__figure"
                onMouseEnter={() => setOnFigure(true)}
                onMouseLeave={() => setOnFigure(false)}
            >
                {spinSwap ? <SpinSwap near={near} /> : FIGURES.map((f, i) => (
                    <video
                        key={f.src}
                        src={near ? f.src : undefined}
                        className={i === figure ? 'lab-testing__figure-video--active' : undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                ))}
            </div>

            {cursor && (
                <div className="lab-testing__crosshair">
                    <div className="lab-testing__line-h" style={{ top: cursor.y }} />
                    <div className="lab-testing__line-v" style={{ left: cursor.x }} />
                    <div className="lab-testing__dot" style={{ left: cursor.x, top: cursor.y }} />
                    {onFigure && (
                        <div className="lab-testing__label" style={{ left: cursor.x + 16, top: cursor.y - 50 }}>
                            <div className="lab-testing__detail lab-testing__detail--white">{FIGURES[figure].title}</div>
                            <p>{FIGURES[figure].text}</p>
                        </div>
                    )}
                </div>
            )}

            <div className="lab-testing__panel-wrap">
                <div className="lab-testing__panel">
                    <div className="lab-testing__row">
                        <div className="lab-testing__tabs-col">
                            <div className="lab-testing__tabs">
                                {TESTS.map((t, i) => (
                                    <button
                                        key={t.name}
                                        type="button"
                                        className={`lab-testing__tab${i === active ? ' lab-testing__tab--active' : ''}`}
                                        onClick={() => setActive(i)}
                                    >
                                        <span className="lab-testing__marker" />
                                        <span>{t.name}</span>
                                    </button>
                                ))}
                            </div>
                            <div className="lab-testing__detail lab-testing__detail--muted lab-testing__desktop">2 tablets a day · No needles</div>
                        </div>
                        <div className="lab-testing__copy">
                            <p>{TESTS[active].text}</p>
                        </div>
                        <div className="lab-testing__aside lab-testing__desktop">
                            <div className="lab-testing__detail lab-testing__detail--muted lab-testing__vertical">Metabolic support · SC-01®</div>
                            <div className="lab-testing__badge">
                                <video src={near ? '/videos/lab-triangle.mp4' : undefined} autoPlay loop muted playsInline />
                            </div>
                        </div>
                    </div>
                    <div className="lab-testing__progress">
                        {TESTS.map((t, i) => (
                            <div key={t.name} className={`lab-testing__bar${i === active ? ' lab-testing__bar--active' : ''}`}>
                                {i === active && <div key={active} className="lab-testing__fill" />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LabTesting

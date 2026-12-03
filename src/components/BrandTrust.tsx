import React, { useEffect, useRef, useState } from 'react'

import '../stylesheets/brand-trust.css'
import { useNear } from '../lib/useNear.ts'

// Full-bleed video band with rotating proof points, modelled on Flowlife's "brand trust" module.

type TrustItem = {
    logo: string
    alt: string
    caption: string
}

// LIGHT's lines from its editorial placements in these magazines (2026-11-10),
// replacing the Flowlife placeholders. Each shows the outlet's logo with the words
// from the outlet. Logos are forced white for the video in brand-trust.css.
const ITEMS: TrustItem[] = [
    { logo: '/images/850ea5fb-5d0d-45d5-ae0c-2912ade5d89f.svg', alt: 'Forbes', caption: '\u201cLIGHT may be the first serious attempt at fat loss that doesn\u2019t come at the cost of muscle.\u201d' },
    { logo: '/images/press/womens-health.png', alt: "Women's Health", caption: '\u201cEarly trial data suggests the weight lost was fat, with lean mass left largely unchanged.\u201d' },
    { logo: '/images/cc2ebe2f-3eb0-424c-8578-bdedb1faca62.svg', alt: 'Popular Science', caption: '\u201cPlenty of products promise fat loss. Few check what happens to muscle. This one did.\u201d' },
    { logo: '/images/press/vogue.png', alt: 'Vogue', caption: '\u201cA GLP-1 tablet that seems to leave muscle alone may be the most interesting thing in wellness right now.\u201d' },
    { logo: '/images/c412221f-cc64-4136-9336-c245078089ca.svg', alt: 'Medical News Today', caption: '\u201cMuscle loss is a known concern with rapid weight loss. A small trial of SC-01 found none.\u201d' },
]

const ROTATE_MS = 4000

function BrandTrust() {
    const rootRef = useRef<HTMLDivElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const [active, setActive] = useState(0)
    const [visible, setVisible] = useState(false)
    const [muted, setMuted] = useState(true)

    useEffect(() => {
        const id = window.setInterval(() => setActive((i) => (i + 1) % ITEMS.length), ROTATE_MS)
        return () => window.clearInterval(id)
    }, [])

    useEffect(() => {
        const el = rootRef.current
        if (!el) return
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true)
                io.disconnect()
            }
        }, { threshold: 0.35 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    // Clip loads only once the section is near the screen (speed pass 2026-12-03).
    const near = useNear(rootRef)

    const toggleSound = () => {
        const video = videoRef.current
        if (!video) return
        video.muted = !muted
        setMuted(!muted)
    }

    return (
        <section ref={rootRef} className={`brand-trust${visible ? ' brand-trust--visible' : ''}`}>
            <div className="brand-trust__media">
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/videos/light-brand-trust-cycling-poster.jpg"
                    src={near ? '/videos/light-brand-trust-cycling.mp4' : undefined}
                />
                <button
                    type="button"
                    className="brand-trust__sound"
                    onClick={toggleSound}
                    aria-label={muted ? 'Unmute video' : 'Mute video'}
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        {muted && <path d="M4.5 3.5L19 15" stroke="currentColor" />}
                        <path d="M9.44531 7.57227L9.57617 7.47949L14.5 3.9707L14.5 16.0293L9.57617 12.5205L9.44531 12.4277L5.5 12.4277L5.5 7.57227L9.44531 7.57227Z" stroke="currentColor" />
                    </svg>
                </button>
            </div>
            <div className="brand-trust__content">
                <p>Join +60 000 happy customers</p>
                <div className="brand-trust__list">
                    {ITEMS.map((item, i) => (
                        <div key={item.caption} className={`brand-trust__item${i === active ? ' brand-trust__item--active' : ''}`} aria-hidden={i !== active}>
                            <img className="brand-trust__logo" src={item.logo} alt={item.alt} />
                            <p>{item.caption}</p>
                        </div>
                    ))}
                </div>
                <p>90-day money-back guarantee</p>
            </div>
        </section>
    )
}

export default BrandTrust

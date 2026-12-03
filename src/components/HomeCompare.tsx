import React, { useEffect, useRef } from 'react'

import LightWordmark from './icons/LightWordmark.tsx'
import { ComparisonCell, ROWS } from '../product3/components/ComparisonBand.tsx'
import '../stylesheets/home-compare.css'

/* "How LIGHT is different" on the home page. Same rows as the product page's
 * table (shared from ComparisonBand, so the two stay in step), redrawn on black
 * with the LIGHT column outlined in the same neon as the bottle spin above. */
function HomeCompare() {
    const ref = useRef<HTMLVideoElement>(null)

    // Plays only while on screen. Under reduced motion it stays still.
    useEffect(() => {
        const video = ref.current
        if (!video) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        video.muted = true
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) video.play().catch(() => {})
            else video.pause()
        }, { threshold: 0.1 })
        io.observe(video)
        return () => io.disconnect()
    }, [])

    return (
        <section className={'hcm'} aria-labelledby={'hcm-title'}>
            {/* Soft light from our own hero photo (~/light-imagery/tools/thermal_pulse.py). */}
            <video
                ref={ref}
                className={'hcm-light'}
                src={'/videos/light-thermal-light.mp4'}
                loop
                muted
                playsInline
                preload={'metadata'}
                aria-hidden={'true'}
            />
            <h2 className={'hcm-title'} id={'hcm-title'}>How LIGHT is different</h2>

            <div className={'hcm-table'} role={'table'}>
                <span className={'hcm-glow'} aria-hidden={'true'} />

                <div className={'hcm-row hcm-row--head'} role={'row'}>
                    <div className={'hcm-cell hcm-cell--light'} role={'columnheader'}>
                        <span className={'hcm-brand'}><LightWordmark /></span>
                    </div>
                    <div className={'hcm-cell'} role={'columnheader'}>GLP-1 drugs</div>
                    <div className={'hcm-cell'} role={'columnheader'}>Herbal supplements</div>
                </div>

                {ROWS.map(row => (
                    <div className={'hcm-row'} role={'row'} key={row.key}>
                        {row.cells.map((cell, i) => (
                            <div className={i === 0 ? 'hcm-cell hcm-cell--light' : 'hcm-cell'} role={'cell'} key={i}>
                                <ComparisonCell text={cell} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default HomeCompare

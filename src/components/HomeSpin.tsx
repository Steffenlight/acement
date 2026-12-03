import React, { useEffect, useRef, useState } from 'react'

import { STUDY_POINTS } from '../product3/components/BenefitsList.tsx'
import ResearchDrawer from '../product3/components/ResearchDrawer.tsx'
import '../stylesheets/home-spin.css'


/* The glowing bottle spin as a full section, with the study results on its
 * left and the product name and study link on its right. Source and how it was made:
 * ~/light-imagery/tests/2026-11-03-spin-glow/NOTES.md. Under reduced motion
 * the poster stays up and the video never starts. */
function HomeSpin() {
    const ref = useRef<HTMLElement>(null)
    const [studyOpen, setStudyOpen] = useState(false)

    // Same playback handling as the gallery videos: React does not reliably
    // set `muted` on the element, and mobile refuses a play() made while the
    // video is off screen. Play on entry, pause on exit.
    useEffect(() => {
        const section = ref.current
        if (!section) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const videos = Array.from(section.querySelectorAll('video'))
        videos.forEach(v => { v.muted = true })
        const io = new IntersectionObserver(([e]) => {
            videos.forEach(v => {
                if (e.isIntersecting) v.play().catch(() => {})
                else v.pause()
            })
        }, { threshold: 0.1 })
        io.observe(section)
        return () => io.disconnect()
    }, [])

    return (
        <section className={'hsp'} ref={ref} aria-label={'LIGHT SC-01'}>
            {/* Light behind the bottle: the same clip as the site footer. */}
            <video
                className={'hsp-light'}
                src={'/videos/footer-bg.mp4'}
                poster={'/images/footer-bg-poster.jpg'}
                loop
                muted
                playsInline
                preload={'metadata'}
                aria-hidden={'true'}
            />
            <div className={'hsp-side hsp-side--left'}>
                <p className={'hsp-label'}>LIGHT SC-01<sup>&#174;</sup> results</p>
                {STUDY_POINTS.map(p => (
                    <div className={'hsp-stat'} key={p.claim}>
                        <strong>{p.claim}</strong>
                        <span>{p.qualifier}</span>
                    </div>
                ))}
                <p className={'hsp-note'}>Average results in a 12-week, placebo-controlled study of 62 adults. Individual results vary.</p>
            </div>
            <video
                className={'hsp-video'}
                src={'/videos/light-glow-spin.mp4'}
                poster={'/images/light-glow-spin-poster.webp'}
                loop
                muted
                playsInline
                preload={'metadata'}
                aria-hidden={'true'}
            />
            <div className={'hsp-side hsp-side--right'}>
                <p className={'hsp-name'}>LIGHT SC-01<sup>&#174;</sup></p>
                <button
                    type={'button'}
                    className={'hsp-study'}
                    onClick={() => setStudyOpen(true)}
                    aria-haspopup={'dialog'}
                    aria-expanded={studyOpen}
                >
                    See study
                </button>
            </div>
            <ResearchDrawer open={studyOpen} onClose={() => setStudyOpen(false)} />
        </section>
    )
}

export default HomeSpin

import React, { useEffect, useRef, useState } from 'react'

import '../stylesheets/home-stories.css'

/* Customer stories on the home page, in the layout of systemlabs.com's
 * "Patient experiences" band: full-bleed footage, a mono label top left, a
 * caption box at the foot and the people as chips in the corner.
 *
 * Holds the place until real footage exists. Replaced Timeline's wall of love,
 * whose videos and quotes were their customers holding their product. LIGHT has
 * no customers yet, so nothing here is attributed to a person: the footage is
 * our own tablets, the chips are empty slots and the caption says so.
 *
 * The loop is the one shot with no people in it, cut from the brand film
 * (light-brand-trust-v2.mp4, 1.43s to 2.08s, slowed and played back and forth).
 * The rest of that film has people talking to camera, and under this label they
 * would read as customers.
 *
 * When real videos exist, swap this for product3/components/VideoTestimonials.tsx,
 * which has the working player, captions and per-person progress. Do not fill
 * these slots with invented names or quotes.
 */
const SLOTS = ['Story 01', 'Story 02', 'Story 03']

/* PREVIEW (2026-11-05): Steffen's clip, in the band to judge how it looks. Not a
 * customer as far as this code knows, so no name goes on it. To go back: restore
 * the tablet loop (light-tablets-loop.mp4, -portrait.mp4, -poster.jpg) and the
 * caption "Our first customers' 90-day stories will live here." */
const CLIP = '/videos/customer-story-preview.mp4'
const POSTER = '/videos/customer-story-preview-poster.jpg'

function HomeStories() {
    const ref = useRef<HTMLVideoElement>(null)
    const [muted, setMuted] = useState(true)

    // React does not reliably set `muted`, and phones refuse a play() made
    // while the video is off screen. Play on entry, pause on exit.
    useEffect(() => {
        const video = ref.current
        if (!video) return
        video.src = CLIP
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        video.muted = true
        const sync = () => {
            const r = video.getBoundingClientRect()
            if (r.bottom > 0 && r.top < window.innerHeight) {
                if (video.paused) video.play().catch(() => {})
            } else if (!video.paused) video.pause()
        }
        sync()
        window.addEventListener('scroll', sync, { passive: true })
        window.addEventListener('resize', sync)
        return () => {
            window.removeEventListener('scroll', sync)
            window.removeEventListener('resize', sync)
        }
    }, [])

    return (
        <section className={'hst'} aria-label={'Customer stories'}>
            <video
                ref={ref}
                className={'hst-video'}
                poster={POSTER}
                loop
                muted
                playsInline
                preload={'metadata'}
            />

            <h2 className={'hst-box hst-label'}>Customer stories</h2>

            <button
                type={'button'}
                className={'hst-sound'}
                aria-label={muted ? 'Unmute' : 'Mute'}
                aria-pressed={!muted}
                onClick={() => {
                    const video = ref.current
                    if (!video) return
                    video.muted = !video.muted
                    setMuted(video.muted)
                }}
            >
                <svg viewBox={'0 0 20 16'} width={19} height={16} aria-hidden={'true'}>
                    <path d={'M1 5.5h3.5L9.5 1.5v13l-5-4H1z'} fill={'currentColor'} />
                    {muted ? (
                        <path d={'M13 5l5 6M18 5l-5 6'} stroke={'currentColor'} strokeWidth={'1.6'} />
                    ) : (
                        <path d={'M13 4.5c1.6 2 1.6 5 0 7M15.5 2.5c2.8 3.2 2.8 7.8 0 11'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.6'} />
                    )}
                </svg>
            </button>

            <ul className={'hst-slots'} aria-hidden={'true'}>
                {SLOTS.map(slot => (
                    <li className={'hst-box hst-slot'} key={slot}>
                        <span className={'hst-square'} />
                        {slot}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default HomeStories

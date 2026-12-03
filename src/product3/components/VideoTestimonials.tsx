import React, { useEffect, useRef, useState } from 'react'
import { useNear } from '../../lib/useNear.ts'


/* MOCKUP ONLY. A copy of systemlabs.com's "Patient experiences" band, built
 * to judge the format before we shoot our own.
 *
 * The footage, posters and captions are System Labs' own customers talking
 * about System Labs. Showing them on a LIGHT sales page would present another
 * company's real customers as ours, so the band refuses to render on the
 * production domain (see PRODUCTION_HOSTS). Swap TESTIMONIALS for LIGHT
 * footage, then delete the guard and public/mockup/systemlabs/.
 *
 * Video and posters are hotlinked from their CDNs. The caption files are
 * copied into public/mockup/systemlabs/ because their CDN refuses cross-origin
 * fetches.
 *
 * Layout and type read off their page: 21:9 on desktop, 4:5 on a phone, mono
 * caps captions in a blurred black box at the bottom, a label top left,
 * captions/pause/mute top right, and one button per person that fills as
 * their video plays. The next person starts when a video ends.
 *
 * Styling in ../stylesheets/video-testimonials.css.
 */

const PRODUCTION_HOSTS = ['acemen.co', 'www.acemen.co', 'lighthealth.co', 'www.lighthealth.co']

type Testimonial = {
    name: string
    video: string
    poster: string
    thumb: string
    captions: string
}

const SANITY = 'https://cdn.sanity.io/images/x3097cti/production/'
const SUPABASE = 'https://ojgjxoeobkdlnokvkrui.supabase.co/storage/v1/object/public/testimonials/'

const TESTIMONIALS: Testimonial[] = [
    {
        name: 'Hanna P.',
        video: SUPABASE + 'system_testimonial_hanna_clean_web.mp4',
        poster: SANITY + '5e82d22cb8a6dd3cd994dfa467f5b6b90aef9f32-2400x1350.jpg?w=1600&auto=format',
        thumb: SANITY + '5e82d22cb8a6dd3cd994dfa467f5b6b90aef9f32-2400x1350.jpg?w=120&fit=max&auto=format',
        captions: '/mockup/systemlabs/hanna.vtt'
    },
    {
        name: 'Joe S.',
        video: SUPABASE + 'system_testimonial_joe_clean_web.mp4',
        poster: SANITY + 'a7afcd6d6e13fe5165065e2bb8e035227df08166-2400x1350.jpg?w=1600&auto=format',
        thumb: SANITY + '4580355df2ce87586a20e3d1f38537b37a737bc2-600x412.jpg?w=120&fit=max&auto=format',
        captions: '/mockup/systemlabs/joe.vtt'
    },
    {
        name: 'Samari I.',
        video: SUPABASE + 'system_testimonial_samari_clean_web.mp4',
        poster: SANITY + 'c9193c8722fb177eae05393df03df51d4351e043-2400x1350.jpg?w=1600&auto=format',
        thumb: SANITY + '284a8c8a541ba931303887994bd59dcbb662e16d-600x418.jpg?w=120&fit=max&auto=format',
        captions: '/mockup/systemlabs/samari.vtt'
    }
]


type Cue = { start: number, end: number, text: string }

function toSeconds(stamp: string) {
    const parts = stamp.trim().split(':').map(Number)
    return parts.reduce((total, part) => total * 60 + part, 0)
}

// Enough WebVTT for these files: timing lines and the text under them.
function parseVtt(source: string): Cue[] {
    return source
        .replace(/\r/g, '')
        .split('\n\n')
        .map(block => block.split('\n').filter(Boolean))
        .map(lines => {
            const timing = lines.findIndex(line => line.includes('-->'))
            if (timing < 0) return null
            const [start, end] = lines[timing].split('-->').map(s => toSeconds(s.split(' ').filter(Boolean)[0]))
            return { start, end, text: lines.slice(timing + 1).join('\n') }
        })
        .filter((cue): cue is Cue => cue !== null)
}


function VideoTestimonials() {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [active, setActive] = useState(0)
    const [cues, setCues] = useState<Cue[]>([])
    const [caption, setCaption] = useState('')
    const [progress, setProgress] = useState(0)
    const [showCaptions, setShowCaptions] = useState(true)
    const [paused, setPaused] = useState(false)
    const [muted, setMuted] = useState(true)
    // Decided after mount so the prerendered /light HTML (no section) matches
    // the first client render on every host; previews then show it.
    const [show, setShow] = useState(false)
    useEffect(() => { setShow(!PRODUCTION_HOSTS.includes(window.location.hostname)) }, [])

    const current = TESTIMONIALS[active]

    useEffect(() => {
        let cancelled = false
        setCues([])
        setCaption('')
        setProgress(0)
        fetch(current.captions)
            .then(response => response.text())
            .then(text => { if (!cancelled) setCues(parseVtt(text)) })
            .catch(() => {})
        return () => { cancelled = true }
    }, [current.captions])

    const sectionRef = useRef<HTMLElement>(null)
    const near = useNear(sectionRef)

    if (!show) return null

    const onTimeUpdate = () => {
        const video = videoRef.current
        if (!video) return
        const t = video.currentTime
        setCaption(cues.find(cue => t >= cue.start && t < cue.end)?.text ?? '')
        setProgress(video.duration ? t / video.duration : 0)
    }

    const togglePause = () => {
        const video = videoRef.current
        if (!video) return
        if (video.paused) { void video.play(); setPaused(false) }
        else { video.pause(); setPaused(true) }
    }

    const toggleMute = () => {
        const video = videoRef.current
        if (!video) return
        video.muted = !video.muted
        setMuted(video.muted)
    }

    // Clips load only once the section is near the screen (speed pass 2026-12-03).

    return (
        <section className={'vt'} aria-label={'Customer experiences'} ref={sectionRef}>
            <div className={'vt-stage'}>
                <video
                    ref={videoRef}
                    key={current.video}
                    className={'vt-video'}
                    src={near ? current.video : undefined}
                    poster={current.poster}
                    autoPlay
                    muted={muted}
                    playsInline
                    preload={'auto'}
                    onTimeUpdate={onTimeUpdate}
                    onPlay={() => setPaused(false)}
                    onEnded={() => setActive((active + 1) % TESTIMONIALS.length)}
                />

                <div className={'vt-box vt-label'}>Patient experiences</div>

                <div className={'vt-controls'}>
                    <button
                        type={'button'}
                        className={showCaptions ? 'vt-icon' : 'vt-icon is-off'}
                        aria-label={showCaptions ? 'Hide captions' : 'Show captions'}
                        aria-pressed={showCaptions}
                        onClick={() => setShowCaptions(!showCaptions)}
                    >
                        <svg viewBox={'0 0 24 18'} width={22} height={16} aria-hidden={'true'}>
                            <rect x={'1'} y={'1'} width={'22'} height={'16'} rx={'2'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.6'} />
                            <text x={'12'} y={'12.6'} textAnchor={'middle'} fontSize={'8'} fontFamily={'monospace'} fill={'currentColor'}>CC</text>
                        </svg>
                    </button>
                    <button type={'button'} className={'vt-icon'} aria-label={paused ? 'Play' : 'Pause'} onClick={togglePause}>
                        {paused ? (
                            <svg viewBox={'0 0 16 16'} width={16} height={16} aria-hidden={'true'}><path d={'M3 1.5v13l11-6.5z'} fill={'currentColor'} /></svg>
                        ) : (
                            <svg viewBox={'0 0 16 16'} width={16} height={16} aria-hidden={'true'}><path d={'M3 1.5h3.5v13H3zM9.5 1.5H13v13H9.5z'} fill={'currentColor'} /></svg>
                        )}
                    </button>
                    <button type={'button'} className={'vt-icon'} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={!muted} onClick={toggleMute}>
                        <svg viewBox={'0 0 20 16'} width={19} height={16} aria-hidden={'true'}>
                            <path d={'M1 5.5h3.5L9.5 1.5v13l-5-4H1z'} fill={'currentColor'} />
                            {muted ? (
                                <path d={'M13 5l5 6M18 5l-5 6'} stroke={'currentColor'} strokeWidth={'1.6'} />
                            ) : (
                                <path d={'M13 4.5c1.6 2 1.6 5 0 7M15.5 2.5c2.8 3.2 2.8 7.8 0 11'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.6'} />
                            )}
                        </svg>
                    </button>
                </div>

                {showCaptions && caption && (
                    <div className={'vt-caption-row'} aria-live={'off'}>
                        <div className={'vt-box vt-caption'}>{caption}</div>
                    </div>
                )}
            </div>

            <div className={'vt-people'}>
                {TESTIMONIALS.map((person, i) => (
                    <button
                        type={'button'}
                        key={person.name}
                        className={i === active ? 'vt-person is-active' : 'vt-person'}
                        aria-label={person.name}
                        aria-pressed={i === active}
                        onClick={() => setActive(i)}
                    >
                        <img className={'vt-thumb'} src={person.thumb} alt={''} />
                        <span className={'vt-person-name'}>
                            <span
                                className={'vt-person-fill'}
                                aria-hidden={'true'}
                                style={{ width: i === active ? `${progress * 100}%` : '0%' }}
                            />
                            <span className={'vt-person-text'}>{person.name}</span>
                        </span>
                    </button>
                ))}
            </div>
        </section>
    )
}


export default VideoTestimonials

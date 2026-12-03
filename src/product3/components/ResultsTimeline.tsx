import React, { useEffect, useRef, useState } from 'react'
import ResearchDrawer from './ResearchDrawer.tsx'
import { useNear } from '../../lib/useNear.ts'
import '../../stylesheets/results-timeline.css'

/* Day 7 / 30 / 90 beside the founder video, under the photo band on /light
 * (2026-11-20). Layout after seed.com's synbiotic page; the words, video and
 * images are ours. The steps keep the home page's three stops (HomeNinetyDays)
 * and end on the core message. The * points to the FDA line in the footer. */

const STEPS = [
    {
        when: '7 days',
        title: 'The noise goes quiet',
        bullets: ['Cravings ease off between meals', 'A meal feels like enough sooner', 'The 3pm crash is easier to ride out'],
    },
    {
        when: '30 days',
        title: 'Other people notice',
        bullets: ['Portions settle on their own', 'No counting, no strict diet', 'Energy holds steady all day'],
    },
    {
        when: '90 days',
        title: 'Lose fat, not muscle',
        bullets: ['Fat comes off and the muscle stays', 'Eating less is just how you eat now', 'Your body keeps burning energy, even at rest'],
    },
]

/* Overlays on the founder video, after Seed's founder film: an opening
 * headline centred over the set, her name and title as a lower third, then
 * subtitles in a dark bar along the bottom, with a few key lines called out
 * large on the left. They run on their own clock over the looping clip (the
 * real take with sound is not shot yet), so they do not match her mouth.
 * Script: ~/light-ads/creative/copy/nina-site-video-script.md. */
// Chunked like Seed's subtitles: mostly whole sentences of up to ~11 words,
// broken where you would pause, shown in a narrow box that wraps to two lines.
const SCRIPT = [
    "I'm Dr. Nina Berg,",
    "microbiologist and chief medical officer at LIGHT.",
    "I spent nine years in big pharma developing GLP-1 drugs.",
    "And they work. The weight comes off.",
    "The problem is, you're not only losing fat.",
    "With shots and synthetic hormones,",
    "up to 50% of the weight you lose can be muscle.",
    "Think of muscle as your engine.",
    "It burns calories all day, even when you're sitting still.",
    "Lose muscle, and you burn fewer calories.",
    "Your metabolic health gets worse.",
    "This is why people on shots",
    "often end up skinny, but not healthy.",
    "To look good naked, you need to keep your muscle",
    "and your metabolic health.",
    "That's why we created LIGHT.",
    "SC-01 is a natural peptide, bioengineered from yeast,",
    "that supports the GLP-1 and GIP your body already makes.",
    "So cravings go quiet and you feel full sooner.",
    "In our twelve-week clinical study, people lost 12 pounds on average.",
    "We measured their body composition with DEXA scans.",
    "The weight that came off was fat. Their muscle stayed.",
    "The goal isn't just to lose weight.",
    "It's to lose fat and keep your muscle.",
    "That's the LIGHT difference.",
]
// Big left-hand callouts, keyed by the subtitle line they appear with.
const lineOf = (start: string) => SCRIPT.findIndex(l => l.startsWith(start))
const CALLOUTS: Record<number, string> = {
    [lineOf('up to 50%')]: 'Up to 50% of the weight you lose can be muscle.',
    [lineOf('Think of muscle')]: 'Muscle is your engine.',
    [lineOf('The weight that came off')]: 'The weight that came off was fat.',
    [lineOf("It's to lose fat")]: 'Lose fat, not muscle.',
}
// Captions start with the first cue (the opening headline that held them
// back until 3.5s is gone).
const TITLE_END = 3.0
const NAME_END = 8.5
// Seed's doctor speaks at about 3.4 words a second; the cues keep that pace.
const CUES = (() => {
    let t = 3.0
    return SCRIPT.map(text => {
        const d = Math.max(1.2, text.split(' ').length / 3.4 + 0.3)
        const cue = { text, start: t, end: t + d }
        t += d
        return cue
    })
})()
const TOTAL = CUES[CUES.length - 1].end + 1.2

function useOverlayClock(paused: boolean) {
    const [t, setT] = useState(0)
    useEffect(() => {
        if (paused) return
        let last = performance.now()
        const id = window.setInterval(() => {
            const now = performance.now()
            setT(prev => (prev + (now - last) / 1000) % TOTAL)
            last = now
        }, 100)
        return () => window.clearInterval(id)
    }, [paused])
    return t
}

function ResultsTimeline() {
    const stepsRef = useRef<HTMLOListElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    // Clip loads only once it is near the screen (speed pass 2026-12-03).
    const nearVideo = useNear(videoRef)
    // The first step starts lit, as on Seed; the rest light up as you reach them.
    const [reached, setReached] = useState(0)
    const [railH, setRailH] = useState(0)
    const [paused, setPaused] = useState(false)
    const [studyOpen, setStudyOpen] = useState(false)
    const t = useOverlayClock(paused)
    const cueIndex = CUES.findIndex(c => t >= c.start && t < c.end)
    const callout = cueIndex >= 0 ? CALLOUTS[cueIndex] ?? CALLOUTS[cueIndex - 1] : undefined

    useEffect(() => {
        const list = stepsRef.current
        if (!list) return
        const items = Array.from(list.children).filter(el => el.classList.contains('rt-step')) as HTMLElement[]
        const onScroll = () => {
            const line = window.innerHeight * 0.6
            let r = 0
            items.forEach((el, i) => { if (el.getBoundingClientRect().top < line) r = i })
            setReached(prev => Math.max(prev, r))
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        const list = stepsRef.current
        if (!list) return
        const items = Array.from(list.children).filter(el => el.classList.contains('rt-step')) as HTMLElement[]
        const target = items[reached]
        if (target) setRailH(target.offsetTop)
    }, [reached])

    const togglePlay = () => {
        const v = videoRef.current
        if (!v) return
        if (v.paused) { v.play(); setPaused(false) } else { v.pause(); setPaused(true) }
    }

    return (
        <section className={'rt'} aria-labelledby={'rt-title'}>
            <h2 className={'rt-heading'} id={'rt-title'}>
                The LIGHT difference
            </h2>
            <button type={'button'} className={'rt-link'} onClick={() => setStudyOpen(true)}>
                See the clinical study <span aria-hidden={'true'}>→</span>
            </button>
            <div className={'rt-grid'}>
                <div className={'rt-left'}>
                    <ol className={'rt-steps'} ref={stepsRef}>
                        <span className={'rt-rail'} aria-hidden={'true'} style={{ height: railH }} />
                        {STEPS.map((s, i) => (
                            <li className={i <= reached ? 'rt-step is-on' : 'rt-step'} key={s.when}>
                                <div className={'rt-head'}>
                                    <span className={'rt-pill'}>{s.when}</span>
                                    <h3 className={'rt-title'}>{s.title}<sup>*</sup></h3>
                                </div>
                                <ul className={'rt-bullets'}>
                                    {s.bullets.map(b => <li key={b}>{b}</li>)}
                                </ul>
                            </li>
                        ))}
                    </ol>
                    <div className={'rt-howto'}>
                        <img src={'/images/light-hero-v3-160.webp'} alt={''} loading={'lazy'} />
                        <div>
                            <h3>How to use</h3>
                            <p>Take 2 tablets a day with water, with or without food.</p>
                        </div>
                    </div>
                </div>
                <div className={'rt-media'}>
                    <div className={'rt-video'}>
                        <video
                            ref={videoRef}
                            src={nearVideo ? '/videos/founder-nina-loop.mp4' : undefined}
                            poster={'/videos/founder-nina-loop-poster.jpg'}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={'metadata'}
                            onLoadedMetadata={e => { e.currentTarget.playbackRate = 1.25 }}
                            onPlay={e => { e.currentTarget.playbackRate = 1.25 }}
                            aria-label={'Dr. Nina Berg, PhD, Chief Medical Officer, LIGHT'}
                        />
                        <button type={'button'} className={'rt-pause'} onClick={togglePlay} aria-label={paused ? 'Play video' : 'Pause video'}>
                            {paused ? (
                                <svg width={'14'} height={'16'} viewBox={'0 0 14 16'} aria-hidden={'true'}><path d={'M1 1l12 7-12 7z'} fill={'currentColor'} /></svg>
                            ) : (
                                <svg width={'12'} height={'16'} viewBox={'0 0 12 16'} aria-hidden={'true'}><path d={'M1 1h3v14H1zM8 1h3v14H8z'} fill={'currentColor'} /></svg>
                            )}
                        </button>
                        <div className={'rt-ov'} aria-hidden={'true'}>
                            {/* Opening headline ("Why you lose muscle on the shots...")
                                removed 2026-11-23: too pointed a comparison with the
                                medication. Her name now shows from the start. */}
                            <p className={t < NAME_END ? 'rt-ov-name is-on' : 'rt-ov-name'}>
                                <span className={'rt-ov-name-main'}>Dr. Nina Berg<small>PhD</small></span>
                                <span className={'rt-ov-name-role'}>Microbiologist, Chief Medical Officer, LIGHT</span>
                            </p>
                            <p className={callout && t >= NAME_END ? 'rt-ov-callout is-on' : 'rt-ov-callout'}>{callout ?? ''}</p>
                            <p className={cueIndex >= 0 && t >= TITLE_END ? 'rt-caption is-on' : 'rt-caption'}>
                                {cueIndex >= 0 ? CUES[cueIndex].text : ''}
                            </p>
                        </div>
                    </div>
                    <div className={'rt-tiles'}>
                        <figure className={'rt-tile rt-tile--rect'}>
                            <img src={'/images/study-cells-wide-800.webp'} alt={'Cells under a microscope'} loading={'lazy'} />
                        </figure>
                        <figure className={'rt-tile rt-tile--circle'}>
                            <img src={'/images/light-hand-v2-600.webp'} alt={'LIGHT SC-01 held at the waist'} loading={'lazy'} />
                        </figure>
                    </div>
                </div>
            </div>
            <ResearchDrawer open={studyOpen} onClose={() => setStudyOpen(false)} />
        </section>
    )
}

export default ResultsTimeline

import React, { useEffect, useState } from 'react'


/* The first ninety days as a full-screen slider in the systemlabs.com style:
 * the bare-stomach photo fills the band, and one frosted panel shows a single
 * stop at a time, Day 07, then Day 30, then Day 90, then back round to Day 07.
 * The tabs, ▶ marker and progress bars are the same as the lab-testing band's,
 * so the two read as one system.
 *
 * The pacing is borrowed from Mars Men's Day 7 / Day 30 / Day 90 tab: something
 * you feel in the first week, something other people see by the first month,
 * and who you are at three months.
 *
 * Day 90 reuses "fat comes off, muscle stays" from the timeline above, which
 * is the claim the DEXA result supports. Keep the two in step if either moves.
 *
 * Styling in ../stylesheets/ninety-day-steps.css.
 */

type Step = { day: string, title: string, lines: string[] }

const STEPS: Step[] = [
    {
        day: 'Day 07',
        title: 'The noise goes quiet',
        lines: [
            'SC-01® starts working with the GLP-1 signal your body already makes.',
            'Cravings ease off, and a meal feels like enough sooner.',
            'The 3pm crash gets easier to ride out.'
        ]
    },
    {
        day: 'Day 30',
        title: 'Other people notice',
        lines: [
            'Portions settle on their own, with no counting.',
            'Energy holds steady from morning to evening.',
            'Someone asks what you are doing differently.'
        ]
    },
    {
        day: 'Day 90',
        title: 'The new normal',
        lines: [
            'Fat comes off, and the muscle stays.',
            'Feeling full sooner is simply how you eat now.',
            'You recognize yourself again.'
        ]
    }
]

// Keep in step with the progress-fill animation in ninety-day-steps.css.
const ROTATE_MS = 6000


function NinetyDaySteps() {
    const [active, setActive] = useState(0)

    // Restarting the timer on every change keeps a click from being cut short.
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const id = window.setTimeout(() => setActive(i => (i + 1) % STEPS.length), ROTATE_MS)
        return () => window.clearTimeout(id)
    }, [active])

    return (
        <section className={'nds'} aria-labelledby={'nds-title'}>
            <div className={'nds-bg'} aria-hidden={'true'}>
                {/* Phones get a taller cut of the same photo, extended a little
                    below the navel with Higgsfield's outpaint, so a narrow band
                    shows more of the body. */}
                <picture>
                    <source media={'(max-width: 767px)'} srcSet={'/images/ninety-day-bg-mobile.webp'} />
                    <img src={'/images/ninety-day-bg.webp'} alt={''} loading={'lazy'} decoding={'async'} />
                </picture>
            </div>

            <h2 className={'nds-title'} id={'nds-title'}>What to expect in your first 90 days</h2>

            <div className={'nds-panel'}>
                <div className={'nds-tabs'} role={'tablist'}>
                    {STEPS.map((s, i) => (
                        <button
                            key={s.day}
                            type={'button'}
                            role={'tab'}
                            aria-selected={i === active}
                            className={i === active ? 'nds-tab is-active' : 'nds-tab'}
                            onClick={() => setActive(i)}
                        >
                            <span className={'nds-marker'} />
                            {s.day}
                        </button>
                    ))}
                </div>

                <div className={'nds-viewport'}>
                    <div className={'nds-track'} style={{ transform: `translateX(-${active * 100}%)` }}>
                        {STEPS.map((s, i) => (
                            <div className={'nds-slide'} key={s.day} role={'tabpanel'} aria-hidden={i !== active}>
                                <h3 className={'nds-heading'}>{s.title}</h3>
                                <ul className={'nds-lines'}>
                                    {s.lines.map(line => <li key={line}>{line}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={'nds-progress'}>
                    {STEPS.map((s, i) => (
                        <div key={s.day} className={i === active ? 'nds-bar is-active' : 'nds-bar'}>
                            {i === active && <div key={active} className={'nds-fill'} />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}


export default NinetyDaySteps

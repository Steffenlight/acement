import React, { useEffect, useRef } from 'react'

import '../stylesheets/home-ninety-days.css'

/* Day 7 / 30 / 90 on the home page, copied from systemlabs.com's
 * "how it works" band: one frosted column down the middle of a full-bleed
 * background, three stacked steps joined by hairlines. Steps light up as
 * they scroll into view.
 *
 * Background is the bright microscopy still from the "How LIGHT is different"
 * band (study-cells-hd.webp, same crop, no wash), swapped in on 2026-11-04.
 * Copy follows product3/components/NinetyDaySteps.tsx; keep the two in step.
 *
 * /light renders the same band over the bare-stomach photo (the `stomach`
 * prop), in place of the old NinetyDaySteps slider since 2026-11-10.
 *
 * `seed` (home, 2026-11-24): same photo, column and steps, restyled after the
 * Seed sections on /light: rounded frosted white panel, centred Suisse
 * headline, dark day pills, sentence-case titles. Styles in
 * home-ninety-days.css under .hnd--seed.
 */
const STEPS = [
    {
        day: 'Day 07',
        title: 'The noise goes quiet',
        body: 'Cravings ease off and a meal feels like enough sooner. The 3pm crash gets easier to ride out.'
    },
    {
        day: 'Day 30',
        title: 'Other people notice',
        body: 'Portions settle on their own, with no counting. Energy holds steady from morning to evening.'
    },
    {
        day: 'Day 90',
        title: 'The new normal',
        body: 'Fat comes off and the muscle stays. Feeling full sooner is simply how you eat now.'
    }
]

function HomeNinetyDays({ stomach = false, seed = false }: { stomach?: boolean; seed?: boolean } = {}) {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const steps = ref.current?.querySelectorAll<HTMLElement>('.hnd-step')
        if (!steps) return
        // A step lights once its top passes 75% of the viewport height.
        const update = () => {
            const line = window.innerHeight * 0.75
            steps.forEach(s => s.classList.toggle('is-in', s.getBoundingClientRect().top < line))
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update)
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
        }
    }, [])

    return (
        <section className={stomach ? 'hnd hnd--stomach' : seed ? 'hnd hnd--seed' : 'hnd'} ref={ref} aria-labelledby={'hnd-heading'}>
            <div className={'hnd-bg'} aria-hidden={'true'}>
                {stomach ? (
                    <picture>
                        <source media={'(max-width: 767px)'} srcSet={'/images/ninety-day-bg-mobile.webp'} />
                        <img src={'/images/ninety-day-bg.webp'} alt={''} loading={'lazy'} decoding={'async'} />
                    </picture>
                ) : (
                    <img src={'/images/study-cells-hd.webp'} alt={''} loading={'lazy'} />
                )}
            </div>

            {!seed && <h2 className={'hnd-heading'} id={'hnd-heading'}>What to expect</h2>}

            <div className={'hnd-panel'}>
                {seed && <h2 className={'hnd-heading'} id={'hnd-heading'}>What to expect</h2>}
                {STEPS.map((s, i) => (
                    <React.Fragment key={s.day}>
                        {i > 0 && <span className={'hnd-line'} aria-hidden={'true'} />}
                        <div className={'hnd-step'}>
                            <span className={'hnd-badge'}>{seed ? s.day.replace(' 0', ' ') : s.day}</span>
                            <h3 className={'hnd-title'}>{s.title}</h3>
                            <p className={'hnd-body'}>{s.body}</p>
                        </div>
                    </React.Fragment>
                ))}
            </div>
        </section>
    )
}

export default HomeNinetyDays

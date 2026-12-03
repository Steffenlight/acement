import React, { useRef, useState } from 'react'
import ResearchDrawer from './ResearchDrawer.tsx'
import { SUBJECTS } from './VerifiedResults.tsx'
import '../../stylesheets/results-seed.css'

/* Seed-style copy of the before/after results (2026-11-23), under the
 * original VerifiedResults so Steffen can compare the two. Same people and
 * numbers (still the placeholders flagged in VerifiedResults.tsx). */
function ResultsSeed() {
    const track = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)
    const [studyOpen, setStudyOpen] = useState(false)

    const step = () => {
        const el = track.current
        const card = el?.firstElementChild as HTMLElement | null
        return card ? card.offsetWidth + 16 : 320
    }
    const onScroll = () => {
        const el = track.current
        if (el) setActive(Math.min(SUBJECTS.length - 1, Math.round(el.scrollLeft / step())))
    }
    const by = (dir: number) => track.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })
    const goTo = (i: number) => track.current?.scrollTo({ left: i * step(), behavior: 'smooth' })

    return (
        <section className={'rs'} aria-labelledby={'rs-title'}>
            <div className={'rs-head'}>
                <h2 className={'rs-title'} id={'rs-title'}>Real results, measured by DEXA</h2>
                <p className={'rs-sub'}>−12 lbs on average in 12 weeks.</p>
                <button type={'button'} className={'rs-link'} onClick={() => setStudyOpen(true)}>
                    See the clinical study <span aria-hidden={'true'}>→</span>
                </button>
            </div>

            <div className={'rs-track'} ref={track} onScroll={onScroll} role={'region'} aria-label={'Participant results'} tabIndex={0}>
                {SUBJECTS.map(s => {
                    const lost = Math.round(s.weight.from - s.weight.to)
                    return (
                        <article className={'rs-card'} key={s.id}>
                            <div className={'rs-photos'}>
                                <figure className={'rs-photo'}>
                                    <img src={s.before} alt={`${s.name} at week 0`} loading={'lazy'} style={{ objectPosition: s.beforePos }} />
                                    <span className={'rs-pill'}>Week 0</span>
                                </figure>
                                <figure className={'rs-photo'}>
                                    <img src={s.after} alt={`${s.name} at week 12`} loading={'lazy'} style={{ objectPosition: s.afterPos }} />
                                    <span className={'rs-pill'}>Week 12</span>
                                </figure>
                            </div>
                            <div className={'rs-body'}>
                                <div>
                                    <p className={'rs-who'}>{s.name}<span>{s.age} · {s.place}</span></p>
                                    <p className={'rs-fat'}>Body fat {s.bodyFat.from}% → {s.bodyFat.to}%</p>
                                </div>
                                <p className={'rs-num'}>−{lost}<small>lbs</small></p>
                            </div>
                        </article>
                    )
                })}
            </div>

            <div className={'rs-nav'}>
                <button type={'button'} className={'rs-arrow'} onClick={() => by(-1)} aria-label={'Previous'}>←</button>
                <div className={'rs-dots'}>
                    {SUBJECTS.map((s, i) => (
                        <button key={s.id} type={'button'} className={'rs-dot'} aria-label={`Show ${s.name}`} aria-current={i === active} onClick={() => goTo(i)} />
                    ))}
                </div>
                <button type={'button'} className={'rs-arrow'} onClick={() => by(1)} aria-label={'Next'}>→</button>
            </div>

            <ResearchDrawer open={studyOpen} onClose={() => setStudyOpen(false)} />
        </section>
    )
}

export default ResultsSeed

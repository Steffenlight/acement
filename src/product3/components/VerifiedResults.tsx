import React from 'react'

import ResearchDrawer from './ResearchDrawer.tsx'
import { ArrowRight } from './OfferBand.tsx'


/* Verified results band. Styling lives in ../stylesheets/verified-results.css.
 *
 * Simplified on 2026-10-28 to match the systemlabs-style sections around it:
 * white band, mono caps, square photo pairs, and each card down to who it is
 * and the pounds lost. The body weight and body fat rows were cut from the
 * cards; the data stays below so they can come back.
 *
 * Reports weight and body fat rather than the serum testosterone it was built
 * for. The shape is unchanged because it was never about testosterone: two
 * photographs of the same person and the one measurement that moved between
 * them. The pounds lost take the headline readout, with the weight they were
 * lost from and the body fat underneath. That is the same division of labour
 * total and free T had — the number everyone understands, then the one that
 * says what it is actually made of. Fifteen pounds means something different
 * at 28% body fat than at 24%.
 *
 * PLACEHOLDER DATA — every measurement, name, age and location below is
 * invented so the layout can be built and reviewed. None of it may ship.
 *
 * Before this section goes live, each entry needs, per docs/10-proof-and-
 * credibility.md:
 *
 *   - a real participant, with signed consent covering both the photographs
 *     and the disclosure of their measurements
 *   - week 0 and week 12 readings taken fasted, before 9am, on the same scale
 *   - body fat by a stated method on both occasions; the standfirst and
 *     footnote below say DEXA, and have to be corrected if it is not
 *   - a copy of each report behind `report`, or the link removed
 *   - every completing participant represented, including non-responders
 *
 * The photographs are real and the numbers are not, which is the one
 * combination that must never reach production: it reads as a verified result
 * and it is not one. Ship this section only once the measurements exist.
 *
 * The four participants are also men, from when this page sold testosterone.
 * The rest of the page now speaks to women. New photography is needed, and
 * the names have to move with it — a woman's name over a man's photograph is
 * worse than what is here. */

export type Subject = {
    id: string
    name: string
    age: number
    place: string
    /** Public path to the week-0 frame, e.g. /images/results/marcus-week0.webp */
    before: string
    /** Public path to the week-12 frame. */
    after: string
    /** Optional object-position per frame, when the two shots were taken at
     *  different distances and the bodies do not line up at the default. */
    beforePos?: string
    afterPos?: string
    /** Body weight, lbs. */
    weight: { from: number; to: number }
    /** Body fat, percent. The half of the claim the scale cannot show. */
    bodyFat: { from: number; to: number }
    /** Measurement report. Null hides the link rather than linking to nothing. */
    report: string | null
}

export const SUBJECTS: Subject[] = [
    {
        // Placeholder name and stats (2026-10-02), chosen to fit the
        // photographs. To be replaced with the real participant's details.
        id: 'subject-06',
        name: 'Rachel D',
        age: 34,
        place: 'Scottsdale, AZ',
        before: '/images/results/subject-06-week0.webp',
        after: '/images/results/subject-06-week12.webp',
        weight: { from: 156, to: 143 },
        bodyFat: { from: 30.2, to: 24.8 },
        report: null,
    },
    {
        // Placeholder name and stats (2026-10-02), chosen to fit the
        // photographs. To be replaced with the real participant's details.
        id: 'subject-07',
        name: 'Hanna L',
        age: 31,
        place: 'Minneapolis, MN',
        before: '/images/results/subject-07-week0.webp',
        after: '/images/results/subject-07-week12.webp',
        weight: { from: 152, to: 138 },
        bodyFat: { from: 31.5, to: 25.9 },
        report: null,
    },
    {
        // Placeholder name and stats (2026-10-02), chosen to fit the
        // photographs. To be replaced with the real participant's details.
        id: 'subject-05',
        name: 'Jessica M',
        age: 28,
        place: 'San Diego, CA',
        before: '/images/results/subject-05-week0.webp',
        after: '/images/results/subject-05-week12.webp',
        weight: { from: 168, to: 152 },
        bodyFat: { from: 33.1, to: 27.4 },
        report: null,
    },
    {
        id: 'subject-01',
        name: 'Marcus H',
        age: 41,
        place: 'Austin, TX',
        before: '/images/results/subject-01-week0.webp',
        after: '/images/results/subject-01-week12.webp',
        weight: { from: 214, to: 199 },
        bodyFat: { from: 28.4, to: 22.6 },
        report: null,
    },
    {
        // Placeholder name and stats (2026-10-02), chosen to fit the
        // photographs. To be replaced with the real participant's details.
        id: 'subject-08',
        name: 'Linda C',
        age: 63,
        place: 'Naples, FL',
        before: '/images/results/subject-08-week0.webp',
        after: '/images/results/subject-08-week12.webp',
        weight: { from: 149, to: 138 },
        bodyFat: { from: 36.0, to: 31.2 },
        report: null,
    },
    {
        id: 'subject-02',
        name: 'Elias V',
        age: 52,
        place: 'Denver, CO',
        before: '/images/results/subject-02-week0.webp',
        after: '/images/results/subject-02-week12.webp',
        weight: { from: 198, to: 184 },
        bodyFat: { from: 26.9, to: 21.0 },
        report: null,
    },
    {
        id: 'subject-03',
        name: 'Tobias R',
        age: 29,
        place: 'Oslo, NO',
        before: '/images/results/subject-03-week0.webp',
        after: '/images/results/subject-03-week12.webp',
        weight: { from: 236, to: 218 },
        bodyFat: { from: 31.2, to: 25.2 },
        report: null,
    },
    {
        id: 'subject-04',
        name: 'Preston K',
        age: 58,
        place: 'Tampa, FL',
        before: '/images/results/subject-04-week0.webp',
        after: '/images/results/subject-04-week12.webp',
        weight: { from: 205, to: 193 },
        bodyFat: { from: 27.5, to: 22.7 },
        report: null,
    },
    {
        // Placeholder name and stats (2026-10-02), chosen to fit the
        // photographs. To be replaced with the real participant's details.
        id: 'subject-09',
        name: 'Priya S',
        age: 30,
        place: 'Chicago, IL',
        before: '/images/results/subject-09-week0.webp',
        after: '/images/results/subject-09-week12.webp',
        weight: { from: 182, to: 164 },
        bodyFat: { from: 37.4, to: 30.6 },
        report: null,
    },
]


function ResultCard({ subject }: { subject: Subject }) {
    const { name, age, place, before, after, beforePos, afterPos, weight, report } = subject

    // The headline number. Start and end stay directly under it, because a
    // loss is only judgeable against what it started from, but they are the
    // supporting line now rather than the readout.
    const lost = weight.from - weight.to

    return (
        <article className={'vr-card'}>
            <div className={'vr-pair'}>
                <div
                    className={'vr-frame'}
                    data-point={'before'}
                    style={beforePos ? ({ '--vr-pos': beforePos } as React.CSSProperties) : undefined}
                >
                    <img src={before} alt={`${name} at week 0`} loading={'lazy'} decoding={'async'} />
                    <span className={'vr-tag'}>Week 0</span>
                </div>
                <div
                    className={'vr-frame'}
                    data-point={'after'}
                    style={afterPos ? ({ '--vr-pos': afterPos } as React.CSSProperties) : undefined}
                >
                    <img src={after} alt={`${name} at week 12`} loading={'lazy'} decoding={'async'} />
                    <span className={'vr-tag'}>Week 12</span>
                </div>
            </div>

            <div className={'vr-data'}>
                <p className={'vr-who'}>{name} · {age} · {place}</p>

                {/* The "Weight lost" label above this was removed. It was set
                    in exactly the type the name line above it uses — same
                    size, same uppercase, same tracking, same grey — so the two
                    read as one undifferentiated block and the card had no
                    hierarchy. The minus sign and the unit say what the number
                    is without it. */}
                <p className={'vr-readout'}>
                    {/* U+2212, not a hyphen: it is cut to the width and height
                        of the digits beside it. */}
                    <span className={'vr-to'}>−{lost}</span>
                    <span className={'vr-unit'}>lbs</span>
                </p>

                {report && (
                    <a className={'vr-lab'} href={report}>View measurements</a>
                )}
            </div>
        </article>
    )
}


function VerifiedResults() {
    // The research drawer and its trigger came down here with the ingredient
    // grid's removal. This is a better home for it than the grid was: the
    // reader has just looked at four sets of results, and the next question is
    // what any of it rests on.
    const [researchOpen, setResearchOpen] = React.useState(false)

    return (
        <section className={'vr'} aria-labelledby={'vr-title'}>
            <div className={'vr-head'}>
                {/* One line, one colour. The result and the thing it did not
                    cost, with nothing separating them. */}
                <h2 className={'vr-title'} id={'vr-title'}>
                    Clinically backed
                </h2>
                {/* Directly under the headline rather than off to the right,
                    and in full ink. The eyebrow that sat above the title is
                    gone: it was a third thing to read before the sentence that
                    actually carries the section. */}
                <p className={'vr-standfirst'}>
                    −12 lbs on average in 12 weeks.
                </p>
            </div>

            <div className={'vr-track'} role={'region'} aria-label={'Participant results'} tabIndex={0}>
                {SUBJECTS.map(subject => <ResultCard key={subject.id} subject={subject} />)}
            </div>

            <div className={'vr-cta'}>
                <button
                    type={'button'}
                    className={'rd-trigger'}
                    onClick={() => setResearchOpen(true)}
                    aria-haspopup={'dialog'}
                    aria-expanded={researchOpen}
                >
                    See study details
                    <ArrowRight />
                </button>
            </div>

            <ResearchDrawer open={researchOpen} onClose={() => setResearchOpen(false)} />

            <div className={'vr-foot'}>
                <p>
                    Individual results, reported as observed. Weight taken fasted before 9am on the
                    same scale at week 0 and week 12, body fat by DEXA on both occasions, alongside
                    each participant's existing training and diet. Open-label and company-funded,
                    with no control group.
                </p>
                {/* Carried down from the ingredient grid's footer when that
                    section was removed. It was the page's DSHEA disclaimer and
                    would otherwise have gone with it. */}
                <p>
                    These statements have not been evaluated by the Food and Drug Administration.
                    This product is not intended to diagnose, treat, cure or prevent any disease.
                </p>
            </div>
        </section>
    )
}


export default VerifiedResults

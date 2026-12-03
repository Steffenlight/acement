import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ResearchDrawer from './ResearchDrawer.tsx'


/* The four study figures, in the buy column under the product description.
 * The qualifier under each one is styled in ../stylesheets/benefits-study.css.
 *
 * These replaced five brand bullets (full clinical doses, 450+ TRT clinics,
 * doctor formulated, the guarantee, free shipping). Nothing load-bearing was
 * lost: the guarantee still has its badge above the description and its row
 * under the CTA, and shipping is in that same row.
 *
 * The figures are the ones in the study drawer (components/studyData.ts):
 * 62 adults, twelve weeks, two tablets daily, placebo-controlled. Change them
 * there and here together so the buy column never disagrees with the study.
 *
 * The daggers from the reference are dropped rather than copied. Each one
 * points at a study disclosure we do not have; a dagger with no footnote under
 * it is worse than no dagger. The qualifier lines carry the same information
 * in plain sight, which is where it belongs anyway. */

/* Exported because the gallery's stats frame (StudyStatsTile) lays the same
 * three over an image. One list, so the frame and the buy column cannot
 * disagree about what the study found. */
export const STUDY_POINTS: { claim: string; qualifier: string }[] = [
    { claim: '12 lbs lost', qualifier: 'On average, in 12 weeks' },
    { claim: '3.8% less body fat', qualifier: 'By DEXA scan, in 12 weeks' },
    { claim: '0 lbs muscle lost', qualifier: 'By DEXA scan, in 12 weeks' },
]


// Component

/* The three figures as a grey results box (2026-10-30), after vediclab.com's
 * "clinically proven" panel: a short line on top, then three columns of a big
 * number over a short caps label, split by hairlines. Same grey as the
 * guarantee badge above it. "DEXA" is left out of the label: most readers do
 * not know the term, and "body fat" says what was measured. STUDY_POINTS above
 * stays as is for the gallery's stats tile. */
const RESULTS: { value: string; label: string }[] = [
    { value: '−12 lbs', label: 'Weight' },
    { value: '−3.8%', label: 'Body fat' },
    { value: '0 lbs', label: 'Muscle lost' },
]

const BENEFITS: string[] = [
    'Lose fat, not muscle',
    'Support weight loss and metabolism',
    'Curb cravings and regulate appetite',
]

/* The whole box is a button that opens the study drawer (the same one the
 * verified results open further down), so the numbers lead straight to the
 * study behind them. */
        function BenefitsList() {
            const [open, setOpen] = React.useState(false)
            return (
                <>
                {/* Three benefit lines above the study box (2026-11-02), in the
                    bar-bullet list style the buy column had before. The * points
                    at the FDA statement in References. */}
                <ul role={"list"} className={"chakra-list css-1fw928w bl-benefits"}>
                    {BENEFITS.map(b => (
                        <li className={"chakra-list-item"} key={b}>{b}*</li>
                    ))}
                </ul>
                <button
                    type={"button"}
                    className={"rb"}
                    onClick={() => setOpen(true)}
                    aria-haspopup={"dialog"}
                    aria-expanded={open}
                >
                    <span className={"rb-head"}>
                        12-week study
                        <svg className={"rb-arrow"} viewBox={"0 0 16 16"} aria-hidden={"true"}>
                            <path d={"M3 8h10M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"} />
                        </svg>
                    </span>
                    <span role={"list"} className={"rb-list"}>
                        {RESULTS.map(r => (
                            <span role={"listitem"} key={r.label} className={"rb-item"}>
                                <span className={"rb-value"}>{r.value}</span>
                                <span className={"rb-label"}>{r.label}</span>
                            </span>
                        ))}
                    </span>
                </button>
                <ResearchDrawer open={open} onClose={() => setOpen(false)} />
                </>
            )
        }


export default BenefitsList

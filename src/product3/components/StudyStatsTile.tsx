import React from 'react'

import { STUDY_POINTS } from './BenefitsList.tsx'
import studyCells from '/images/study-cells.webp'


/* Gallery frame: the headline study figure from the buy column, laid over the
 * cell image at the size the review frame beside it uses for its quote.
 *
 * This used to carry all three figures at 64px on a 1600-wide canvas, which
 * is 15px on a phone and unreadable. The review frame (Img id 15) sets its
 * quote at roughly 130px on the same canvas, 1.2 line pitch, with a 48px
 * spaced-caps attribution under it and an 8% side margin. Those are the
 * measurements this frame now follows, so the two read as a pair. One figure,
 * not three: at this size there is room for one message, which is also the
 * only way it stays legible at 375px.
 *
 * The figure is STUDY_POINTS[0], imported rather than retyped, so this frame
 * cannot disagree with the buy column or the study drawer. The second line
 * and the caps line are the qualifier split in two.
 *
 * Two tones, chosen with TONE below:
 *
 *   'ink'    Near-black type in the clean band at the top of the image
 *            (10-35% of the height, L=148..174, the only place dark type
 *            clears 4.5:1 without a scrim). Same idea as before, bigger.
 *
 *   'white'  White type at the bottom, over the cell cluster, the way the
 *            review frame sets its quote over the portrait. The cluster's
 *            gaps run up to L=200, so white on its own would not read; a
 *            bottom-up gradient scrim (55% black fading out by 45% of the
 *            height) brings the band under the type below L=90.
 */

const W = 1600
const H = 2000

const TONE: 'ink' | 'white' = 'white'

const INK = '#12181C'
const WHITE = '#FFFFFF'

const SANS = 'Suisse Intl, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif'

const MARGIN_X = 128          // 8% of W, as the review frame
const HEAD_SIZE = 130
const HEAD_PITCH = 156        // 1.2 line height
const CAPS_SIZE = 44

// Headline as two lines, caps as one. STUDY_POINTS[0] is
// "12 lbs lost" / "On average, in 12 weeks", so the headline reads
// "12 lbs lost / in 12 weeks." and the caps "ON AVERAGE. PLACEBO-CONTROLLED STUDY."
const point = STUDY_POINTS[0]
const [qualifierLead, qualifierRest] = point.qualifier.split(/,\s*/, 2)
const HEADLINE = qualifierRest ? [point.claim, `${qualifierRest}.`] : [point.claim]
const CAPS = `${qualifierLead}. Placebo-controlled study.`.toUpperCase()


function StudyStatsTile() {
    const fill = TONE === 'ink' ? INK : WHITE
    // Ink sits in the clean top band; white sits low, like the review quote.
    const firstBaseline = TONE === 'ink' ? 380 : 1560
    const capsBaseline = firstBaseline + HEAD_PITCH * (HEADLINE.length - 1) + 110

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            /* Sized exactly like the gallery's photo frames: intrinsic
               dimensions as attributes, then maxWidth/height:auto in CSS. A
               percentage width does not resolve here, because the wrapper is a
               shrink-to-fit block with no definite width of its own, and the
               SVG falls back to 300px while the photos beside it stretch to
               the frame. */
            width={W}
            height={H}
            preserveAspectRatio={'xMidYMid slice'}
            role={'img'}
            aria-label={
                `Study result over a microscopy image: ${point.claim}, ${point.qualifier.toLowerCase()}.`
            }
            /* The gallery frame is a <button>, which sets uppercase on
               everything inside it, and that reaches SVG text too. */
            style={{ display: 'block', maxWidth: '100%', height: 'auto', textTransform: 'none' }}
        >
            {TONE === 'white' && (
                <defs>
                    <linearGradient id={'study-stats-scrim'} x1={0} y1={1} x2={0} y2={0}>
                        <stop offset={0} stopColor={'#000'} stopOpacity={0.55} />
                        <stop offset={0.45} stopColor={'#000'} stopOpacity={0} />
                    </linearGradient>
                </defs>
            )}

            <image
                href={studyCells}
                x={0} y={0} width={W} height={H}
                preserveAspectRatio={'xMidYMid slice'}
            />

            {TONE === 'white' && (
                <rect x={0} y={0} width={W} height={H} fill={'url(#study-stats-scrim)'} />
            )}

            {HEADLINE.map((line, i) => (
                <text
                    key={line}
                    x={MARGIN_X} y={firstBaseline + i * HEAD_PITCH} fill={fill}
                    fontFamily={SANS} fontSize={HEAD_SIZE} fontWeight={450} letterSpacing={-3}
                >
                    {line}
                </text>
            ))}
            <text
                x={MARGIN_X} y={capsBaseline} fill={fill} fillOpacity={TONE === 'white' ? 0.85 : 1}
                fontFamily={SANS} fontSize={CAPS_SIZE} fontWeight={400} letterSpacing={4}
            >
                {CAPS}
            </text>
        </svg>
    )
}


export default StudyStatsTile

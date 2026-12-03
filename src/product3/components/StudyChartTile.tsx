import React from 'react'

import { STUDY } from './studyData.ts'


/* The study result as a gallery frame, on Timeline's own chart layout: eyebrow
 * at the top, dotted gridlines, a muted placebo bar beside an accent bar, the
 * figure set large against the accent bar, and the measure and duration
 * underneath.
 *
 * Two things are ours rather than theirs. The bars hang DOWN from a zero line
 * at the top, because the result is a reduction and a column growing upward
 * reads as "more" no matter what the label says. And the palette is cool
 * rather than warm: steel blue on a cool grey field instead of Timeline's red
 * on bone, taking the direction from Acorn's biotech work.
 *
 * Inline SVG rather than a flat export, which is how Timeline renders theirs
 * too: it keeps Suisse Intl live, stays sharp at any density, and the numbers
 * come from studyData.ts so the frame cannot drift from the study drawer.
 *
 * The eyebrow reads CLINICAL STUDY RESULTS, not "clinically proven". Our trial
 * is unpublished (STUDY.published.journal is "pending"), and "proven" on an
 * unpublished supplement trial is the exact phrasing that draws an FTC letter.
 */

// Geometry, in the 1600x2000 user space. The frame is cropped to the slot's
// 4:5 by the gallery, which is the same ratio, so nothing is lost.
const W = 1600
const H = 2000
const ZERO = 330          // the zero line, which the bars hang from
const PX_PER_UNIT = 76    // 15 lbs therefore reaches y=1470, clear of the footer
const BAR_W = 400

const CHART = STUDY.results.chart
const PLACEBO = CHART.bars.find(b => !b.accent)!
const BRAND = CHART.bars.find(b => b.accent)!

// Placebo on the left, brand on the right, as in the reference.
const PLACEBO_X = 380
const BRAND_X = 840
const PLACEBO_MID = PLACEBO_X + BAR_W / 2
const BRAND_MID = BRAND_X + BAR_W / 2

const len = (units: number) => units * PX_PER_UNIT

const INK = '#12181C'
const MUTED = '#6B767C'
const FIELD = '#EDEFF1'
const RULE = '#C9CFD3'
const PLACEBO_FILL = '#C3CBD0'

/* The accent bar runs a cool gradient rather than one flat blue, taking the
 * direction from Acorn's biotech work: pale steel at the axis deepening to
 * near-charcoal at the tip. It reads the right way round for a reduction,
 * since the bar gets heavier the further it falls.
 *
 * ACCENT_DEEP doubles as the pill's type colour, because the pill sits at the
 * dark end where the gradient has bottomed out. */
const ACCENT_PALE = '#6E97AB'
const ACCENT_DEEP = '#1F3C4C'

const SANS = 'Suisse Intl, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif'


function StudyChartTile() {
    const brandEnd = ZERO + len(BRAND.value)
    const placeboEnd = ZERO + len(PLACEBO.value)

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
                `Clinical study result: ${BRAND.label} reduced body weight by ` +
                `${BRAND.value} ${CHART.unit} over twelve weeks, against ` +
                `${PLACEBO.value} ${CHART.unit} on placebo.`
            }
            /* The gallery frame is a <button>, which sets uppercase on
               everything inside it, and that reaches SVG text too. */
            style={{ display: 'block', maxWidth: '100%', height: 'auto', textTransform: 'none' }}
        >
            {/* userSpaceOnUse so the ramp is pinned to the bar's own run, from
                the zero line to its tip, rather than to the element's bounding
                box. If the value changes the ramp still ends where the bar
                does. */}
            <defs>
                <linearGradient
                    id={'sc-accent'}
                    gradientUnits={'userSpaceOnUse'}
                    x1={0} y1={ZERO} x2={0} y2={brandEnd}
                >
                    <stop offset={'0%'} stopColor={ACCENT_PALE} />
                    <stop offset={'100%'} stopColor={ACCENT_DEEP} />
                </linearGradient>
            </defs>

            <rect x={0} y={0} width={W} height={H} fill={FIELD} />

            <text
                x={W / 2} y={150} textAnchor={'middle'} fill={INK}
                fontFamily={SANS} fontSize={44} fontWeight={450} letterSpacing={4.4}
            >
                CLINICAL STUDY RESULTS
            </text>

            {/* Zero line plus one rule per tick. Dotted on a 14px pitch, as the
                reference has them, and drawn full-bleed so they read as an axis
                rather than as a box around the bars. */}
            {[0, ...CHART.ticks].map(tick => (
                <line
                    key={tick}
                    x1={0} x2={W}
                    y1={ZERO + len(tick)} y2={ZERO + len(tick)}
                    stroke={RULE} strokeWidth={5} strokeDasharray={'5 13'}
                />
            ))}

            {/* Bars hang from the zero line. Rounded at the growing end only,
                so they read as descending from the axis rather than floating. */}
            <path
                d={
                    `M ${PLACEBO_X} ${ZERO}` +
                    ` H ${PLACEBO_X + BAR_W}` +
                    ` V ${placeboEnd - 16}` +
                    ` a 16 16 0 0 1 -16 16` +
                    ` H ${PLACEBO_X + 16}` +
                    ` a 16 16 0 0 1 -16 -16` +
                    ` Z`
                }
                fill={PLACEBO_FILL}
            />
            <path
                d={
                    `M ${BRAND_X} ${ZERO}` +
                    ` H ${BRAND_X + BAR_W}` +
                    ` V ${brandEnd - 16}` +
                    ` a 16 16 0 0 1 -16 16` +
                    ` H ${BRAND_X + 16}` +
                    ` a 16 16 0 0 1 -16 -16` +
                    ` Z`
                }
                fill={'url(#sc-accent)'}
            />

            {/* Under its own bar, because the space above it is the axis. */}
            <text
                x={PLACEBO_MID} y={placeboEnd + 76} textAnchor={'middle'} fill={MUTED}
                fontFamily={SANS} fontSize={40} fontWeight={450} letterSpacing={4}
            >
                {PLACEBO.label.toUpperCase()}
            </text>

            {/* The brand pill sits inside the accent bar near its end, where the
                reference puts its own. */}
            <g>
                <rect
                    x={BRAND_MID - 150} y={brandEnd - 160} width={300} height={104}
                    rx={52} fill={'#FFFFFF'}
                />
                <text
                    x={BRAND_MID} y={brandEnd - 89} textAnchor={'middle'} fill={ACCENT_DEEP}
                    fontFamily={SANS} fontSize={46} fontWeight={450} letterSpacing={7}
                >
                    {BRAND.label.toUpperCase()}
                </text>
            </g>

            {/* The figure, at the growing end of the accent bar. The minus is a
                U+2212, not a hyphen, so it matches the digits' weight. */}
            <text
                x={BRAND_MID} y={brandEnd + 186} textAnchor={'middle'} fill={INK}
                fontFamily={SANS} fontSize={156} fontWeight={450} letterSpacing={-4.5}
            >
                {CHART.headline}
            </text>

            <text
                x={W / 2} y={1790} textAnchor={'middle'} fill={INK}
                fontFamily={SANS} fontSize={46} fontWeight={450} letterSpacing={4.6}
            >
                BODY WEIGHT
            </text>
            <text
                x={W / 2} y={1880} textAnchor={'middle'} fill={MUTED}
                fontFamily={SANS} fontSize={42} fontWeight={400}
            >
                after 12 weeks
            </text>
        </svg>
    )
}


export default StudyChartTile

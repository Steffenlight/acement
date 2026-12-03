import React from 'react'

import founderPortrait from '/images/light-portrait.webp'


/* Gallery frame: the founder's line over her portrait, drawn live like the
 * study and review frames (Img id 12).
 *
 * Set centred, the way the founder section further down the page sets the
 * same quote: Timeline's slab quote mark on top, the quote under it, her name
 * and title under that. Centred also keeps the type on the black sweater,
 * which fills the middle of the lower half; the studio backdrop (L=200+)
 * shows at both edges below the shoulders, and a left-set block would run
 * into it on every line.
 *
 * The quote is the second paragraph of the founder story, first person
 * plural, cut after "muscle loss" with "naturally" added (2026-11-02). Set
 * in the gallery's mono caps, the same as the photo headlines (.gh in
 * gallery-caption.css): 72px on the 1600x2000 canvas is the headline's
 * share of the frame width at desktop size.
 *
 * A bottom-up scrim (60% black, gone by 55% of the height) evens out the
 * sweater's highlights and the backdrop at the edges under the lower lines.
 *
 * Name and title as in the founder section: "Dr. Nina Berg, PhD",
 * "Co-founder, LIGHT". */

const W = 1600
const H = 2000

const WHITE = '#FFFFFF'
// Seed-style sans in sentence case (2026-11-23), to match the hero.
const MONO = '"Suisse Intl", -apple-system, Helvetica, Arial, sans-serif'

const CENTRE_X = W / 2
const HEAD_SIZE = 80
const HEAD_PITCH = 96
const CAPS_SIZE = 46
const CAPS_PITCH = 56

const QUOTE = [
    'We wanted to create',
    'something that reduced',
    'fat without muscle',
    'loss, naturally.',
]
const NAME = 'Dr. Nina Berg, PhD'
const ROLE = 'Co-founder, LIGHT'

// Timeline's slab quote mark: their path and viewBox (19.52 x 17.472),
// scaled up so it sits at 120 wide on this canvas.
const MARK_PATH = 'M 8 9.472 L 8 17.472 L 0 17.472 L 0 8.896 L 4.16 0 L 8.256 0 L 4.544 9.472 Z M 19.264 9.472 L 19.264 17.472 L 11.264 17.472 L 11.264 8.896 L 15.424 0 L 19.52 0 L 15.808 9.472 Z'
const MARK_SCALE = 120 / 19.52
const MARK_W = 19.52 * MARK_SCALE
const MARK_H = 17.472 * MARK_SCALE

const FIRST_BASELINE = 1398  // last caps line 160 up from the foot, as on every frame
const MARK_Y = FIRST_BASELINE - HEAD_SIZE - 60 - MARK_H
const NAME_BASELINE = FIRST_BASELINE + HEAD_PITCH * (QUOTE.length - 1) + 110


function FounderQuoteTile() {
    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            /* Sized like the other drawn frames: intrinsic dimensions as
               attributes, then maxWidth/height:auto, because the wrapper is a
               shrink-to-fit block and a percentage width falls back to 300px. */
            width={W}
            height={H}
            preserveAspectRatio={'xMidYMid slice'}
            role={'img'}
            aria-label={`Quote from our founder over her portrait: ${QUOTE.join(' ')} ${NAME}, ${ROLE}.`}
            /* The gallery frame is a <button>, which uppercases everything
               inside it, SVG text included. */
            style={{ display: 'block', maxWidth: '100%', height: 'auto', textTransform: 'none' }}
        >
            <defs>
                <linearGradient id={'founder-quote-scrim'} x1={0} y1={1} x2={0} y2={0}>
                    <stop offset={0} stopColor={'#000'} stopOpacity={0.6} />
                    <stop offset={0.55} stopColor={'#000'} stopOpacity={0} />
                </linearGradient>
            </defs>

            <image
                href={founderPortrait}
                x={0} y={0} width={W} height={H}
                preserveAspectRatio={'xMidYMid slice'}
            />
            <rect x={0} y={0} width={W} height={H} fill={'url(#founder-quote-scrim)'} />

            <path
                d={MARK_PATH}
                transform={`translate(${CENTRE_X - MARK_W / 2} ${MARK_Y}) scale(${MARK_SCALE})`}
                fill={WHITE}
                fillOpacity={0.6}
            />

            {QUOTE.map((line, i) => (
                <text
                    key={line}
                    x={CENTRE_X} y={FIRST_BASELINE + i * HEAD_PITCH} fill={WHITE}
                    textAnchor={'middle'}
                    fontFamily={MONO} fontSize={HEAD_SIZE} fontWeight={400} letterSpacing={-1.5}
                >
                    {line}
                </text>
            ))}

            <text
                x={CENTRE_X} y={NAME_BASELINE} fill={WHITE}
                textAnchor={'middle'}
                fontFamily={MONO} fontSize={CAPS_SIZE} fontWeight={400} letterSpacing={0}
            >
                {NAME}
            </text>
            <text
                x={CENTRE_X} y={NAME_BASELINE + CAPS_PITCH} fill={WHITE} fillOpacity={0.7}
                textAnchor={'middle'}
                fontFamily={MONO} fontSize={CAPS_SIZE} fontWeight={400} letterSpacing={0}
            >
                {ROLE}
            </text>
        </svg>
    )
}


export default FounderQuoteTile

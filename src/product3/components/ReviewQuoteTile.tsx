import React from 'react'

import reviewPhoto from '/images/review-braids-v2.webp'


/* Gallery frame: a customer quote over a portrait, drawn live rather than
 * exported flat. Replaces the capture's Mitopure review frame (Img id 15),
 * and follows its measurements so the two study frames beside it keep the
 * same scale: five stars at ~55% of the height, the quote in three lines at
 * 130px on a 1600x2000 canvas with a 1.2 pitch, then the name and
 * "verified review" in 44px spaced caps, all from an 8% left margin.
 *
 * White type. The portrait is dark where the quote sits (neck and shoulder,
 * L=70..110 on average) but the studio backdrop shows through at the bottom
 * left between the braids and the neck, up to L=236. A bottom-up scrim (75%
 * black at the foot, 55% at 30%, gone by 60% of the height) takes that patch
 * under L=110 so the second line and the name still clear it. The quote block also sits a little
 * higher than the reference's to stay off the palest part.
 *
 * 2026-11-03: new photo (review-braids-v2.webp, same shot, cooler grade)
 * and the type moved to the gallery's mono caps, sized like the founder
 * frame (72px quote, 38px caps), so the drawn frames and the photo
 * headlines read as one set. Stars scaled down to match. Centred and
 * bottom-anchored like the founder frame: the last caps line sits 160 up
 * from the foot (the gallery's 10cqw), see gallery-caption.css.
 *
 * PLACEHOLDER COPY. The quote and name are invented for layout, like the
 * study figures. Swap QUOTE and NAME for a real review before this ships.
 */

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

const QUOTE = ['The food noise', 'is gone. I eat', 'when I’m hungry.']
const NAME = 'Amara K.'
const TAG = 'Verified review'

const STARS_Y = 1336          // star row centre
const STAR_R = 26             // outer radius
const STAR_GAP = 72
const FIRST_BASELINE = 1490   // first quote line
const NAME_BASELINE = FIRST_BASELINE + HEAD_PITCH * (QUOTE.length - 1) + 110


// Five-point star centred on (cx, cy).
function starPath(cx: number, cy: number, r: number): string {
    const inner = r * 0.42
    const pts: string[] = []
    for (let i = 0; i < 10; i++) {
        const radius = i % 2 === 0 ? r : inner
        const a = -Math.PI / 2 + (i * Math.PI) / 5
        pts.push(`${(cx + radius * Math.cos(a)).toFixed(1)},${(cy + radius * Math.sin(a)).toFixed(1)}`)
    }
    return `M${pts.join('L')}Z`
}


function ReviewQuoteTile() {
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
            aria-label={`Five-star customer review: ${QUOTE.join(' ')} ${NAME}, ${TAG.toLowerCase()}.`}
            /* The gallery frame is a <button>, which uppercases everything
               inside it, SVG text included. */
            style={{ display: 'block', maxWidth: '100%', height: 'auto', textTransform: 'none' }}
        >
            <defs>
                <linearGradient id={'review-quote-scrim'} x1={0} y1={1} x2={0} y2={0}>
                    <stop offset={0} stopColor={'#000'} stopOpacity={0.75} />
                    <stop offset={0.3} stopColor={'#000'} stopOpacity={0.55} />
                    <stop offset={0.6} stopColor={'#000'} stopOpacity={0} />
                </linearGradient>
            </defs>

            <image
                href={reviewPhoto}
                x={0} y={0} width={W} height={H}
                preserveAspectRatio={'xMidYMid slice'}
            />
            <rect x={0} y={0} width={W} height={H} fill={'url(#review-quote-scrim)'} />

            {[0, 1, 2, 3, 4].map(i => (
                <path
                    key={i}
                    d={starPath(CENTRE_X + (i - 2) * STAR_GAP, STARS_Y, STAR_R)}
                    fill={WHITE}
                />
            ))}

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
                {TAG}
            </text>
        </svg>
    )
}


export default ReviewQuoteTile

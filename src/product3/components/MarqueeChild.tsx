import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import { REVIEWS } from './ReviewsMarquee.tsx'


// Component
/* The gallery strip (under the hero tile on desktop, under the
 * carousel on phones). Was "#1 doctor recommended / peptide weight
 * support"; customer quotes since 2026-11-03, after Mars Men, who run
 * quotes in the first screen. Same placeholder quotes as the reviews
 * marquee, so both get swapped for real reviews together. */
function MarqueeChild() {
    return (
        <div className={"rfm-child"} style={{"--transform":"none", display:"flex"}}>
            {REVIEWS.map(r => (
                <div className={"chakra-stack css-6r1cf2"} key={r.author}>
                    <p className={"chakra-text css-1327hnk"}>
                        ·
                    </p>
                    <p className={"chakra-text css-1327hnk"}>
                        {r.quote}
                    </p>
                    <p className={"chakra-text css-d9f0z0"}>
                        {r.author}
                    </p>
                </div>
            ))}
        </div>
    )
}


export default MarqueeChild

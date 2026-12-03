import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import { REVIEWS } from '../product3/components/ReviewsMarquee.tsx'



// Component

        function ReviewsMarquee() {
            return (
                <div
                    className={"rfm-marquee-container reviews-marquee css-1r9wea"}
                    style={{
                        "--pause-on-hover": "running",
                        "--pause-on-click": "running",
                        "--width": "100%",
                        "--transform": "none",
                    }}
                >
                    <div
                        className={"rfm-marquee"}
                        style={{
                            "--play": "running",
                            "--direction": "normal",
                            "--duration": "43.9096875s",
                            "--delay": "0s",
                            "--iteration-count": "infinite",
                            "--min-width": "100%",
                        }}
                    >
                        <div className={"rfm-initial-child-container"}>
                            <MarqueeItems />
                        </div>
                    </div>
                    <div
                        className={"rfm-marquee"}
                        style={{
                            "--play": "running",
                            "--direction": "normal",
                            "--duration": "43.9096875s",
                            "--delay": "0s",
                            "--iteration-count": "infinite",
                            "--min-width": "100%",
                        }}
                    >
                        <MarqueeItems />
                    </div>
                </div>
            )
        }
    

// Subcomponents

        function ReviewItem({
            quote,
            author,
        }: {
            quote: string;
            author: string;
        }) {
            return (
                <div className={"rfm-child"} style={{"--transform": "none"}}>
                    <div className={"chakra-stack css-1j6o91x"}>
                        <h2 className={"chakra-text css-1327hnk"}>
                            {quote}
                        </h2>
                        <p className={"chakra-text css-v5oyqe"}>
                            ·
                        </p>
                        <p className={"chakra-text css-2hoiag"}>
                            {author}
                        </p>
                    </div>
                </div>
            )
        }

        /* Same quotes as the product page, from one list, so the two pages can't
         * disagree. They're placeholders: see the note on REVIEWS. */
        function MarqueeItems() {
            return (
                <>
                    {REVIEWS.map(r => (
                        <ReviewItem key={r.author} quote={r.quote} author={r.author} />
                    ))}
                </>
            )
        }


export default ReviewsMarquee

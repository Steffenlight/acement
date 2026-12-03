import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Reviews from './Reviews.tsx'


// Real LIGHT buyer reviews, quoted word for word from the sample-buyer export
// (reviewsData.json). Short ones, because the marquee sets them at display
// size and a long quote scrolls past unread. Swap only for other real quotes.
export const REVIEWS = [
    { quote: "“Turns off the food noise”", author: "Abby W." },
    { quote: "“Lost weight without changing diet”", author: "Missey Y." },
    { quote: "“I feel a lot more full between meals!”", author: "Elizabet G." },
    { quote: "“Cravings gone!!!”", author: "Justine M." },
    { quote: "“Feeling so much lighter and less hungry.”", author: "Sally E." },
    { quote: "“Noticed the food noise was calmed.”", author: "Shirlee R." },
]


// Component

        function ReviewsMarquee() {
            return (
                <div
                    className={"rfm-marquee-container reviews-marquee css-1r9wea"}
                    style={{
                        "--pause-on-hover": "running",
                        "--pause-on-click": "running",
                        "--width": "100%",
                        "--transform": "none"
                    } as React.CSSProperties}
                >
                    <div
                        className={"rfm-marquee"}
                        style={{
                            "--play": "running",
                            "--direction": "normal",
                            "--duration": "44.5025s",
                            "--delay": "0s",
                            "--iteration-count": "infinite",
                            "--min-width": "100%"
                        } as React.CSSProperties}
                    >
                        <div className={"rfm-initial-child-container"}>
                            {REVIEWS.map((r) => (
                                <ReviewItem key={r.author} quote={r.quote} author={r.author} />
                            ))}
                        </div>
                    </div>
                    <div
                        className={"rfm-marquee"}
                        style={{
                            "--play": "running",
                            "--direction": "normal",
                            "--duration": "44.5025s",
                            "--delay": "0s",
                            "--iteration-count": "infinite",
                            "--min-width": "100%"
                        } as React.CSSProperties}
                    >
                        {REVIEWS.map((r) => (
                            <ReviewItem key={r.author} quote={r.quote} author={r.author} />
                        ))}
                    </div>
                </div>
            )
        }
    

// Subcomponents

        function ReviewItem({
            quote,
            author
        }: {
            quote: string;
            author: string;
        }) {
            return (
                <div
                    className={"rfm-child"}
                    style={{"--transform": "none"} as React.CSSProperties}
                >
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
    

export default ReviewsMarquee

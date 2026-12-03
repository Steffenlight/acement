import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Solid_five_point_star from './icons/Solid_five_point_star.tsx'
import Solid_filled_circle from './icons/Solid_filled_circle.tsx'
import Solid_five_point_star7 from './icons/Solid_five_point_star7.tsx'
import Solid_filled_circle1 from './icons/Solid_filled_circle1.tsx'
import Rating from './Rating.tsx'
import RatingFilter from './RatingFilter.tsx'
import TireView from './TireView.tsx'
import RatingFilterList from './RatingFilterList.tsx'
import Reviews from './Reviews.tsx'
import { REVIEW_AVERAGE, REVIEW_COUNT, REVIEW_RECOMMEND_PCT } from './reviewStats.ts'


// Component

        function CustomerReviews({ ratingFilter = null, onRatingFilter }: { ratingFilter?: number | null; onRatingFilter?: (rating: number | null) => void }) {
            return (
                <div className={"css-dlkjlw"}>
                    <div className={"css-hztovv"}>
                        <h2 className={"chakra-text css-m9n0f0"}>
                            Customer reviews
                        </h2>
                        <div className={"css-qy5qjr"}>
                            <div className={"chakra-stack css-mbfx4q"}>
                                <div className={"css-1nylpq2"}>
                                    <Rating rating={REVIEW_AVERAGE} />
                                    <Solid_five_point_star7 />
                                </div>
                                <p className={"chakra-text css-5t897g"}>
                                    {`Based on ${REVIEW_COUNT.toLocaleString('en-US')} reviews`}
                                </p>
                            </div>
                            <div className={"chakra-stack css-mbfx4q"}>
                                <div className={"chakra-stack css-15b7orw"}>
                                    <p className={"chakra-text css-1kcmo00"}>
                                        <span className={"chakra-text css-1azuhk2"}>
                                            {REVIEW_RECOMMEND_PCT}
                                        </span>
                                        <span className={"chakra-text css-1vq1gfk"}>
                                            %
                                        </span>
                                    </p>
                                </div>
                                <p className={"chakra-text css-5t897g"}>
                                    Would recommend this product
                                </p>
                            </div>
                        </div>
                        <RatingFilterList active={ratingFilter} onSelect={onRatingFilter} />
                        <a className={"chakra-button css-12q62e"} href={"mailto:support@lighthealth.co?subject=My%20LIGHT%20review"}>
                            Write a review
                        </a>
                    </div>
                </div>
            )
        }
    

// Subcomponents

        function MetricItem({
            prefix,
            suffix,
            variant,
            score
        }: {
            prefix: string;
            suffix: string;
            variant: "side" | "wheel";
            score: string;
        }) {
            return (
                <>
                    <div className={"css-0"}>
                        <p className={"chakra-text css-azbbkx"}>
                            {`Average `}
                            {`${prefix} `}
                            <span className={"css-epvm6"}>
                                {suffix}
                                <Solid_filled_circle1 />
                            </span>
                        </p>
                    </div>
                    <div className={"css-c4d6ik"}>
                        <TireView variant={variant} />
                    </div>
                    <div className={"css-s2uf1z"}>
                        <p className={"chakra-text css-fhd0dq"}>
                            {score}
                        </p>
                    </div>
                </>
            )
        }
    

export default CustomerReviews

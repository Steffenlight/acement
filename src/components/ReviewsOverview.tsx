import React from 'react'
import { Link } from 'react-router-dom'

import Filled_five_point_star2 from './icons/Filled_five_point_star2.tsx'
import Filled_five_point_star3 from './icons/Filled_five_point_star3.tsx'
import Filled_five_point_star4 from './icons/Filled_five_point_star4.tsx'
import Filled_five_point_star5 from './icons/Filled_five_point_star5.tsx'
import { REVIEW_AVERAGE, REVIEW_COUNT } from '../product3/components/reviewStats.ts'


// Rating chip over the home review strip. Average and count come from the same
// reviewStats.ts as the /light page, so the two pages always show one number.
// 4.8 reads as five full stars, as on /light.
function ReviewsOverview() {
    return <div className={"chakra-stack reviews-overview css-1bu7rmc"}>
    	<Link to={"/light"} className={"chakra-button css-59q361 ro-chip"}>
    		<span className={"chakra-stack css-erspa2"} role={"img"} aria-label={`${REVIEW_AVERAGE} out of 5 stars`}>
    			<Filled_five_point_star2 />
    			<Filled_five_point_star3 />
    			<Filled_five_point_star4 />
    			<Filled_five_point_star5 />
    			<Filled_five_point_star2 />
    		</span>
    		<span className={"ro-score"}>{REVIEW_AVERAGE}</span>
    		<span className={"ro-count"}>{REVIEW_COUNT.toLocaleString('en-US')} reviews</span>
    	</Link>
    </div>
}


export default ReviewsOverview

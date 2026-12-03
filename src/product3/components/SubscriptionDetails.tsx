import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Curved_swap_arrows from './icons/Curved_swap_arrows.tsx'
import Filled_black_circle from './icons/Filled_black_circle.tsx'


// The two rows that open under whichever supply tier is selected. The cadence
// line follows the tier, so it has to be passed in rather than hard-coded the
// way the capture had it.
const CADENCE: Record<string, string> = {
    "m3": "3 boxes today, 1st box free. Then 3 boxes every 12 weeks",
    "m1": "1 box delivered every 4 weeks"
}


// Component
function SubscriptionDetails({ dataId }: { dataId: string }) {
    return <div className={"chakra-stack css-484pv"}>
    	<div className={"css-1rbe0yd"}>
    		<Curved_swap_arrows />
    		<p className={"chakra-text css-fhd0dq"}>
    			{CADENCE[dataId] ?? CADENCE["m3"]}
    		</p>
    	</div>
    	<div className={"css-1rbe0yd"}>
    		<Filled_black_circle />
    		<p className={"chakra-text css-fhd0dq"}>
    			Skip, pause or cancel anytime
    		</p>
    	</div>
    </div>
}


export default SubscriptionDetails

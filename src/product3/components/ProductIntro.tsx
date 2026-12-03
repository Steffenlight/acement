import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Verified_badge_checkmark from './icons/Verified_badge_checkmark.tsx'
import RatingButton from './RatingButton.tsx'
import Rating from './Rating.tsx'
import Price from './Price.tsx'


// Component
function ProductIntro() {
    return <div className={"product_intro css-13o7eu2"}>
    	{/* Social-proof pill in place of the "Bestseller" and "50% off for
    	    life" badges, copied from get.timeline.com/lp/muscle-meta's "Join
    	    200,000+ customers" lockup: three overlapping avatars on a hairline
    	    pill. The avatars are generated placeholders at
    	    /images/customers/, not real customers; swap for real ones (any
    	    120px square crop) when there are customers to show. Styling in
    	    ../stylesheets/customers-pill.css. */}
    	<div className={"chakra-stack css-1b8ypgg"}>
    		<p className={"cp"}>
    			<span className={"cp-avatars"} aria-hidden={"true"}>
    				<img src={"/images/customers/avatar-01.webp"} alt={""} width={24} height={24} />
    				<img src={"/images/customers/avatar-02.webp"} alt={""} width={24} height={24} />
    				<img src={"/images/customers/avatar-03.webp"} alt={""} width={24} height={24} />
    			</span>
    			Join +60 000 happy customers
    		</p>
    	</div>
    	{/* Set in the page's mono caps (2026-10-28). The pi-title rule keeps
    	    it from wrapping on narrow viewports. */}
    	<h1 className={"chakra-text css-ryxp7a pi-title"}>
    		GLP-1 oral peptide
    	</h1>
    	<div className={"css-pignbj"}>
    		<RatingButton />
    	</div>
    	<div className={"css-zw6yzs"}>
    		<span className={"chakra-badge css-1ui2mij"}>
    			<div className={"css-pugf83"}>
    				<Verified_badge_checkmark />
    			</div>
    			<span className={"css-1tqud6q"}>
    				90 day money-back guarantee
    			</span>
    		</span>
    	</div>
    	<div className={"css-1jdlkwt"}>
    		{/* The trailing † is dropped with the rest of them: it pointed at a
    		    study disclosure this page does not carry. */}
    		<p className={"chakra-text css-u3zvhu"}>
    			Lose fat, not muscle. The natural oral peptide that’s clinically backed to improve your metabolic health.
    		</p>
    	</div>
    </div>
}


export default ProductIntro

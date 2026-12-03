import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Filled_five_point_star from './icons/Filled_five_point_star.tsx'
import Filled_five_point_star1 from './icons/Filled_five_point_star1.tsx'
import Mitopure_logo_badge from './icons/Mitopure_logo_badge.tsx'
import Filled_five_point_star10 from './icons/Filled_five_point_star10.tsx'
import Filled_five_point_star11 from './icons/Filled_five_point_star11.tsx'
import Filled_five_point_star12 from './icons/Filled_five_point_star12.tsx'
import Filled_five_point_star13 from './icons/Filled_five_point_star13.tsx'
import Filled_five_point_star14 from './icons/Filled_five_point_star14.tsx'
import RecommendedBadge from './RecommendedBadge.tsx'
import ActionLink from './ActionLink.tsx'
import ReviewsOverview from './ReviewsOverview.tsx'
import ReviewsMarquee from './ReviewsMarquee.tsx'
import ChartPanel from './ChartPanel.tsx'
import CarouselButton from './CarouselButton.tsx'
// Press quotes shared with /light, so both pages carry the same five outlets.
import PressItems from '../product3/components/PressItems.tsx'
import PressItem from '../product3/components/PressItem.tsx'
import '../product3/stylesheets/press-marquee.css'
import HeroPagination from './HeroPagination.tsx'
import FactsList from './FactsList.tsx'
import HeroSystemBar from './HeroSystemBar.tsx'
import HomeSpin from './HomeSpin.tsx'
import StickyCta from '../product3/components/StickyCta.tsx'
import CompareGlass from '../product3/components/CompareGlass.tsx'
import ResultsSeed from '../product3/components/ResultsSeed.tsx'
import SeedFaq from '../product3/components/SeedFaq.tsx'
import ClosingSeed from '../product3/components/ClosingSeed.tsx'
// The study drawer's frame (fixed panel, scrim) loads with /light's styles.ts,
// so the home page brings it in itself for the reused sections' drawers.
import '../product3/stylesheets/research-drawer.css'
import FounderHighlights from './FounderHighlights.tsx'
import '../stylesheets/facts-system.css'
import RenewalStudy from './RenewalStudy.tsx'

// Component
function MitopurePage() {
    return <main className={"css-0"}>
    	<div className={"section--hero hs-hero"}>
    		<div className={"hs-media"}>
    			<picture>
    				<source media={"(max-width: 767px)"} srcSet={"/images/light-hero-back.webp"} />
    				<img className={"hs-bg"} src={"/images/light-hero-back-wide.webp"} alt={"Person seen from behind, arms raised, holding a bottle of LIGHT"} />
    			</picture>
    		</div>
    		<HeroSystemBar />
    	</div>
    	<div className={"section--reviews-overview-carousel css-97fe6u"}>
    		<div className={"css-hjkrkj"}>
    			<div className={"css-f9qfdi"}>
    				<div className={"css-1kaj2z2"}>
    					<ReviewsOverview />
    					
            <ReviewsMarquee />
        
    				</div>
    			</div>
    		</div>
    	</div>
    	<div className={"section--facts fs-facts css-1dqk32g"}>
    		<h2 className={"fs-label"}>Benefits</h2>
    		<div className={"css-qeh7q3"}>
    			<div className={"css-idi58q"}>
    				<div className={"css-1du4m26 sf-hidden"}>
    
    				</div>
    				<div className={"css-2cr9mn"}>
    					{/* The badge that followed the ingredient name was Timeline's
    					    Mitopure pill. Dropped rather than redrawn: SC-01® carries
    					    its own mark in the ®, and a second lockup at this size
    					    competes with the LIGHT wordmark in the header. */}
    					<p className={"chakra-text css-1v3m2dw"}>
    						<span className={"fs-eyebrow"}>
    							LIGHT SC-01<sup>&#174;</sup>
    						</span>
    						Less fat. More muscle.
    						<span className={"fs-subtitle"}>The natural peptide for your metabolic health.</span>
    					</p>
    				</div>
    			</div>
    			
            <FactsList />
        
    			<div className={"css-1p3jt6j sf-hidden"}>
    
    			</div>
    		</div>
    	</div>
    	{/* Bottle spin moved under Benefits (Steffen 2026-12-03): Benefits now
    	    follows the review strip directly. */}
    	<HomeSpin />
    	{/* Founder quote straight under Benefits (Steffen 2026-12-03). */}
    	<FounderHighlights />
    	{/* From here down the home page reuses the /light sections, so the two
    	    pages share one set of content (Steffen 2026-12-03). They replaced
    	    HomeNinetyDays ("What to expect", off /light since 2026-11-24) and
    	    HomeCompare (the older "How LIGHT is different"). The wrapper gives
    	    them the .product-page-3 scope their stylesheets expect. */}
    	<div className={"product-page-3 lp-shared"}>
    		<CompareGlass />
    		<ResultsSeed />
    	</div>
    	{/* Box-less host: the press quote styles are scoped to .product-page-3. */}
    	<div className={"product-page-3 press-host"}>
    	<div className={"section--press-marquee css-umz1rd"}>
    		<div className={"css-170rc7p"}>
    			<div className={"rfm-marquee-container css-1fwbold"} style={{"--pause-on-hover":"paused", "--pause-on-click":"paused", "--width":"100%", "--transform":"none"}}>
    				<div className={"rfm-marquee"} style={{"--play":"running", "--direction":"normal", "--duration":"68.8s", "--delay":"0s", "--iteration-count":"infinite", "--min-width":"100%"}}>
    					
            <PressItems />
        
    				</div>
    				<div className={"rfm-marquee"} style={{"--play":"running", "--direction":"normal", "--duration":"68.8s", "--delay":"0s", "--iteration-count":"infinite", "--min-width":"100%"}}>
    					
                <PressItem dataId="1" />
            
    					
                <PressItem dataId="2" />
            
    					
                <PressItem dataId="3" />
            
    					
                <PressItem dataId="4" />
            
    					
                <PressItem dataId="5" />
            
    					
                <PressItem dataId="6" />
            
    					
                <PressItem dataId="7" />
            
    					
                <PressItem dataId="8" />
            
    					
                <PressItem dataId="9" />
            
    					
                <PressItem dataId="10" />
            
    				</div>
    			</div>
    		</div>
    	</div>
    	</div>
    	<div className={"product-page-3 lp-shared"}>
    		<SeedFaq />
    		<ClosingSeed />
    	</div>
    	<hr className={"chakra-divider css-eho3un"}>
    
    	</hr>
    	{/* Box-less host: the bar's stylesheet is scoped to .product-page-3. */}
    	<div className={"product-page-3 fs-study-host"}>
    		<StickyCta target={".hs-cta"} href={"/light"} />
    	</div>
    </main>
}


export default MitopurePage

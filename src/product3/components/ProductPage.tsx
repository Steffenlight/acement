import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import EmptyDiv from './EmptyDiv.tsx'
import BenefitsList from './BenefitsList.tsx'
import ReviewsMarquee from './ReviewsMarquee.tsx'
// The reviews strip's mono style lives with the home page; before the route
// split (2026-12-03) it reached /light by sharing one bundle.
import '../../stylesheets/facts-system.css'
import LongevityHeading from './LongevityHeading.tsx'
import PressItems from './PressItems.tsx'
import PressItem from './PressItem.tsx'
import FrequentlyAskedQuestions from './FrequentlyAskedQuestions.tsx'
import QuestionsContact from './QuestionsContact.tsx'
import QuestionsLink from './QuestionsLink.tsx'
import SeedReviews from './SeedReviews.tsx'
import InsideSC01 from './InsideSC01.tsx'
import MediaGallery from './MediaGallery.tsx'
import ProductIntro from './ProductIntro.tsx'
import SubscriptionSelector from './SubscriptionSelector.tsx'
import ShippingBenefits from './ShippingBenefits.tsx'
import Accordion from './Accordion.tsx'
import ComparisonCategories from './ComparisonCategories.tsx'
import ComparisonTable from './ComparisonTable.tsx'
import CustomerReviews from './CustomerReviews.tsx'
import Reviews from './Reviews.tsx'
import { useState } from 'react'
// Off the page for now; see the note where it used to render.
// import TransformationTimeline from './TransformationTimeline.tsx'
// Off the page for now; see the note where it used to render.
// import TransformationTimelineSimple from './TransformationTimelineSimple.tsx'
// Replaced on the page by the home band over the stomach photo (2026-11-10).
// import NinetyDaySteps from './NinetyDaySteps.tsx'
import VideoTestimonials from './VideoTestimonials.tsx'
import CompareGlass from './CompareGlass.tsx'
import SeedFaq from './SeedFaq.tsx'
import ClosingSeed from './ClosingSeed.tsx'
import StickyCta from './StickyCta.tsx'
import BrandTrust from '../../components/BrandTrust.tsx'
import LabTesting from '../../components/LabTesting.tsx'
import '../../stylesheets/founder-guarantee-duo.css'
import BenefitsBand from './BenefitsBand.tsx'
import ResultsTimeline from './ResultsTimeline.tsx'
import ResultsSeed from './ResultsSeed.tsx'
// import SameWeight from './SameWeight.tsx'
import HeroSeed from './HeroSeed.tsx'


// Component
// `top` replaces the gallery and buy box (used by /light-v2); everything
// below them is shared with /light.
function ProductPage({ top, spinSwap = false }: { top?: React.ReactNode; spinSwap?: boolean } = {}) {
    return <main className={"css-zv7ju9"}>
    	{/* The Seed-style hero is the top of the page (2026-11-23). It
    	    replaced the old gallery + buy box (ProductIntro, BenefitsList,
    	    SubscriptionSelector, ShippingBenefits), whose files are kept.
    	    /light-v2 still passes its own `top`. */}
    	{top ?? <HeroSeed />}
    	{/* Photo band with the four benefits, right under the hero (2026-11-20). */}
    	<BenefitsBand />
    	{/* FatNotMuscle (Seed's ViaCap section) moved to the home page on
    	    2026-11-27 (Steffen). */}
    	{/* Same weight, different body: Tonum's slider in the Seed look (2026-11-27). */}
    	{/* "Same weight. A different body." hidden (Steffen 2026-12-01): off
    	    brand. Restore with <SameWeight /> and its import. */}
    	{/* Day 7 / 30 / 90 beside the founder video (2026-11-20). */}
    	<ResultsTimeline />
    	{/* Moved up under the LIGHT difference timeline (2026-11-22): the
    	    comparison, then the press video band. CompareGlass is
    	    "How LIGHT is different" in seed.com's glass-table style, in place of
    	    ComparisonBand, which the home page still uses. */}
    	<CompareGlass />
    	{/* Seed's strains + ingredients block, under the comparison (Steffen 2026-11-24). */}
    	<InsideSC01 />
    	<BrandTrust />
    	<div className={"section--reviews-overview-carousel css-97fe6u"}>
    		<div className={"css-hjkrkj"}>
    			<div className={"css-f9qfdi"}>
    				<div className={"css-1kaj2z2"}>

            <ReviewsMarquee />

    				</div>
    			</div>
    		</div>
    	</div>
    	{/* The Day 07 / 30 / 90 "What to expect" band (HomeNinetyDays stomach)
    	    was taken off /light on 2026-11-24 (Steffen). The home page still
    	    uses the component. */}
    	{/* The before/after results, straight after what the 90 days promise.
    	    Seed-style version (2026-11-23); it replaced VerifiedResults, whose
    	    file stays because it holds the SUBJECTS data this one reads. */}
    	<ResultsSeed />
    	{/* TransformationTimeline ("What to expect in your first days", the
    	    Hour 08 to Day 90+ photo carousel) was taken off the page on
    	    2026-10-28. The component and its images are kept for reuse; put
    	    <TransformationTimeline /> back here, or anywhere else, to restore it. */}
    	{/* Who made it, straight after what it does. Her quote now lives in
    	    the portrait band; the FounderStory photo band is gone. */}
    	{/* Founder + guarantee tiles (fg-duo) removed 2026-12-01 at Steffen's
    	    request. Components kept: FounderHighlights, GuaranteeBanner. */}
    	{/* Dark again (2026-11-24). The light version is kept in LabTesting:
    	    pass `light` to bring it back. */}
    	<LabTesting spinSwap={spinSwap} />
    	{/* TransformationTimelineSimple ("What to expect in your first days",
    	    the Hour 08 card plus Day 07 / 30 / 90+ dots) was taken off the page
    	    on 2026-10-28. The component is kept; put
    	    <TransformationTimelineSimple /> back to restore it. */}
    	{/* Mockup with System Labs' own footage. Renders everywhere except
    	    acemen.co until it has LIGHT footage; see the note in the file. */}
    	<VideoTestimonials />
    	{/* Press quotes, back near the foot of the page after the guarantee. */}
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
    	{/* Clinician Reviews iframe (/frames/light-clinicians) hidden until
    	    real clinician reviews are in (Steffen 2026-12-01). Restore:
    	    <div className="section--fr-testimonials css-1quqpr3"><iframe
    	    title="frontrow-testimonials" id="frontrow-testimonials"
    	    className="iframe-frontrow-testimonials css-x5sxj9" frameBorder="0"
    	    sandbox="allow-same-origin allow-popups allow-top-navigation-by-user-activation"
    	    style={{height:"1107px", display:"block"}} src="/frames/light-clinicians/index.html" /></div> */}
    	{/* FAQ and closing band in the Seed look (2026-11-27). The old
    	    Timeline FAQ (FrequentlyAskedQuestions, Accordion "1") and
    	    ClosingBanner files are kept. */}
    	<SeedFaq />
    	<ClosingSeed />
    	{/* Full review list moved to the very bottom (Steffen 2026-11-27). */}
    	<div className={"section--product-reviews css-12cc8yw"}>
    		<div className={"css-hjkrkj"}>
    			<div className={"css-f9qfdi"}>
                    <SeedReviews />
    			</div>
    		</div>
    	</div>
    	<StickyCta />
    </main>
}



// Summary and list share one star filter: clicking a rating bar filters the list.
function ReviewsSection() {
    const [ratingFilter, setRatingFilter] = useState<number | null>(null)
    return (
        <>
            <CustomerReviews ratingFilter={ratingFilter} onRatingFilter={setRatingFilter} />
            <Reviews ratingFilter={ratingFilter} onClearFilter={() => setRatingFilter(null)} />
        </>
    )
}

export default ProductPage

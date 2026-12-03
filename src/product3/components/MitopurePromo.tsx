import React from 'react'
import type { JSX } from 'react/jsx-runtime'

/* Closing promo band. Markup and classes are still the science page's (CSS in
 * product/stylesheets/science-banner.css); the copy, the badge and the button
 * are LIGHT's. The badge keeps the Mitopure pill's shape and its red,
 * rgb(194, 72, 63), with SC-01 set in it instead of the Mitopure wordmark. */

const BUY_CTA = '.product-page-3 .ob-cta'


function Sc01Badge() {
    return (
        <svg viewBox={"0 0 64 24"} height={22} focusable={"false"} role={"img"} aria-label={"SC-01"} xmlns={"http://www.w3.org/2000/svg"} style={{ width: 'auto', color: '#C2483F', flex: 'none' }}>
            <rect width={"64"} height={"24"} rx={"12"} fill={"currentColor"} />
            <text x={"32"} y={"16.5"} textAnchor={"middle"} fill={"#FFFFFC"} fontSize={"13"} fontWeight={"500"} letterSpacing={"0.2"} style={{ fontFamily: 'var(--timeline-fonts-sans)' }}>
                SC-01®
            </text>
        </svg>
    )
}


// Component
function MitopurePromo() {
    const goToBuyBox = () => {
        document.querySelector(BUY_CTA)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    return <div className={"chakra-stack css-16nkz8l"}>
    	<div className={"chakra-stack powered-by-mitopure css-1n9n0g6"}>
    		<h2 className={"chakra-text css-zdfcm7"}>
    			Powered by
    		</h2>
    		<Sc01Badge />
    	</div>
    	<h3 className={"chakra-text css-17rnpvt"}>
    		<span className={"chakra-text css-1hl3kow"}>
    			Work with your body, not against it.
    		</span>
    		<span className={"chakra-text css-12du0zj"}>
    			{' '}Discover LIGHT, two daily tablets that support your natural GLP-1 response.
    		</span>
    	</h3>
    	<button type={"button"} className={"chakra-button css-1bib11y"} onClick={goToBuyBox}>
    		<span className={"children"}>Start today</span>
    	</button>
    </div>
}


export default MitopurePromo

import React from 'react'
import TraceLine from './TraceLine.tsx'
import { Link } from 'react-router-dom'

import '../stylesheets/hero-system.css'

// Bottom bar over the hero video, modelled on systemlabs.com:
// bracketed side panels in mono, mono headline + sans subline, full-width white CTA.
function HeroSystemBar() {
    return (
        <div className={"hs-bar"}>
            <div className={"hs-panel hs-panel--left"}>
                <span className={"hs-corners"} aria-hidden={"true"} />
                <img
                    className={"hs-thumb"}
                    src={"/images/founder-nina-thumb.webp"}
                    alt={"Dr. Nina Berg, PhD, co-founder of LIGHT"}
                />
                <p className={"hs-mono"}>
                    Founded by a<br />
                    <b>female PhD</b>
                </p>
            </div>

            <div className={"hs-center"}>
                <div className={"hs-copy"}>
                    <h1 className={"hs-headline"}>
                        GLP-1 peptide,<br />
                        bioengineered from nature
                    </h1>
                    <p className={"hs-sub"}>
                        Fewer cravings. Full sooner.<br />
                        Lose fat, keep muscle. Burn more at rest.
                    </p>
                </div>
                <Link to={"/light"} className={"hs-cta"}>
                    <TraceLine radius={999} />
                    <span>See if LIGHT is right for you</span>
                    <svg width={"10"} height={"10"} viewBox={"0 0 10 10"} aria-hidden={"true"}>
                        <path d={"M1 0L10 5L1 10Z"} fill={"currentColor"} />
                    </svg>
                </Link>
            </div>

            <div className={"hs-panel hs-panel--right"}>
                <span className={"hs-corners"} aria-hidden={"true"} />
                <span className={"hs-square"} />
                <p className={"hs-mono"}>
                    No injections.<br />
                    No prescription.<br />
                    <b>Just 2 tablets<br />
                    a day.</b>
                </p>
            </div>
        </div>
    )
}

export default HeroSystemBar

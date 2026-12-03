import React from 'react'

import { SectionLink } from '../../components/SiteFooter.tsx'
import '../stylesheets/closing-seed.css'

/* Closing band in the Seed look (2026-11-27), replacing the Timeline-style
 * ClosingBanner (file kept). Seed's product page has no closing band, so this
 * follows the image cards on seed.com's home page, as FatNotMuscle does: the
 * photo in a 32px-cornered card inset 16px, cream Suisse type 40/44, a small
 * frosted pill above it and a cream pill button. Copy turned into the 90-day
 * money-back guarantee (Steffen 2026-11-27); same photo. */

function ClosingSeed() {
    return (
        <section className="cs" aria-labelledby="cs-title">
            <div className="cs-card">
                <img className="cs-img" src="/images/light-closing-couple.webp" alt="" loading="lazy" decoding="async" />
                <div className="cs-copy">
                    <p className="cs-pill">90-day money-back guarantee</p>
                    <h2 id="cs-title" className="cs-title">
                        Love it, or your money back.
                    </h2>
                    <p className="cs-sub">Give LIGHT a full 90 days. If it isn&apos;t right for you, we&apos;ll refund your order in full.</p>
                    <SectionLink hash="#start" className="cs-btn">Start today</SectionLink>
                </div>
            </div>
        </section>
    )
}

export default ClosingSeed

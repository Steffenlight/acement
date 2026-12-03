import React, { useRef } from 'react'
import { useNear } from '../../lib/useNear.ts'


/* 90-day money-back guarantee banner. Layout follows Timeline's "Powered by
 * Mitopure" banner on timeline.com/products/mitopure-gummies; the measurements
 * and the reasoning live in ../stylesheets/guarantee-banner.css.
 *
 * Two photographs rather than one cropped two ways: on desktop the picture
 * runs the full width behind the copy, and on mobile it sits above the copy at
 * 5:4, cut in on the mouth and the tablet so it still reads at 367px. */

function GuaranteeBanner() {
    // Clip loads only once the banner is near the screen (speed pass 2026-12-03).
    const mediaRef = useRef<HTMLDivElement>(null)
    const near = useNear(mediaRef)
    return (
        <section className="gb gb--seed" aria-labelledby="gb-title">
            <div className="gb-card">
                {/* Dark pass (2026-11-24): the spinning glow bottle on black, for
                    more contrast next to the founder tile. The pale-blue still
                    (light-guarantee-blue.webp) and the mouth shots stay in
                    public/images. */}
                <div className="gb-media gb-media--video" ref={mediaRef}>
                    <video
                        src={near ? '/videos/light-glow-spin.mp4' : undefined}
                        poster="/images/light-glow-spin-poster.webp"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label="A bottle of LIGHT SC-01 turning, outlined in white light"
                    />
                </div>
                <div className="gb-copy">
                    <div className="gb-eyebrow">
                        <span>Powered by</span>
                        <span className="gb-pill">SC-01®</span>
                    </div>
                    <h2 id="gb-title" className="gb-title">
                        <span className="gb-title-lead">Love it, or your money back. </span>
                        <span className="gb-title-rest">
                            Give LIGHT a full 90 days. If it isn&apos;t right for you, we&apos;ll refund your order in full.
                        </span>
                    </h2>
                </div>
            </div>
        </section>
    )
}


export default GuaranteeBanner

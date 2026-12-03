import React, { useEffect, useRef, useState } from 'react'

import { SectionLink } from '../../components/SiteFooter.tsx'
import '../stylesheets/fat-not-muscle.css'

/* "Lose fat, not muscle" (2026-11-24). Layout copied from seed.com's ViaCap
 * section on its home page: a blurred photo behind one big frosted card, the
 * statement, a pill button and a stat card on the left, the product turning
 * in the middle, and two callouts joined to it by dashed lines.
 *
 * Ours: the sunbeam bottle photo (light-hero-wide.webp) blurred behind, the
 * black bottle spin (light-imagery/finals/light-spin-1080.mp4) in place of
 * the capsule. The spin's pale backdrop is multiplied into the card, so only
 * the bottle reads.
 *
 * Every number is from the SC-01 trial and says so (approved_claims.md):
 * 3.8% less body fat, lean mass unchanged on DEXA, 12 weeks. */

function useNear(ref: React.RefObject<HTMLElement | null>) {
    const [near, setNear] = useState(false)
    useEffect(() => {
        if (!ref.current) return
        const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true) }, { rootMargin: '600px' })
        o.observe(ref.current)
        return () => o.disconnect()
    }, [ref])
    return near
}

function FatNotMuscle() {
    const ref = useRef<HTMLElement>(null)
    const near = useNear(ref)

    return (
        <section className="fm" ref={ref} aria-labelledby="fm-title">
            <div className="fm-card">
                <div className="fm-copy">
                    <p className="fm-eyebrow"><span className="fm-dot" />SC-01<sup>®</sup> technology</p>
                    <h2 id="fm-title" className="fm-title">Most weight loss takes muscle with it. SC-01<sup>®</sup> doesn&apos;t.</h2>
                    <SectionLink hash="#start" className="fm-cta">Shop LIGHT SC-01<sup>®</sup></SectionLink>
                    {/* Two trial numbers (Steffen 2026-11-24; he saw a −12 lbs only
                        version and preferred this). The 12 lbs may only be shown
                        with the placebo figure and the 12 weeks beside it
                        (approved_claims.md), hence the line under them. */}
                    <div className="fm-stat">
                        <div className="fm-stat-pair">
                            <div className="fm-stat-col">
                                <p className="fm-stat-num"><span className="fm-arrow" aria-hidden="true">↓</span>12 lbs</p>
                                <p className="fm-stat-label">weight lost</p>
                            </div>
                            <div className="fm-stat-col">
                                <p className="fm-stat-num">0 lbs</p>
                                <p className="fm-stat-label">muscle lost</p>
                            </div>
                        </div>
                        <p className="fm-stat-note">From a 12-week clinical trial.<sup>*</sup><br />People on placebo lost 2.4 lbs.</p>
                    </div>
                </div>

                <div className="fm-visual">
                    <div className="fm-bottle" aria-hidden="true">
                        {/* Cut-out bottle, no backdrop and no tablets, as an animated
                            WebP: iPhone Safari tinted the see-through part of the
                            video, which drew a box around the bottle. */}
                        <picture>
                            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/light-spin-warm-alpha-poster.webp" />
                            <img
                                src={near ? '/images/light-spin-warm-anim.webp' : '/images/light-spin-warm-alpha-poster.webp'}
                                alt=""
                                width={720}
                                height={720}
                                decoding="async"
                            />
                        </picture>
                    </div>
                    <div className="fm-note fm-note--fat">
                        <h3>Less body fat</h3>
                        <p>Works with your body&apos;s own GLP-1, so you feel full sooner and eat less. In the trial, the weight lost was fat.</p>
                    </div>
                    <div className="fm-note fm-note--muscle">
                        <h3>Keeps your muscle</h3>
                        <p>DEXA scans in the 12-week trial showed no muscle loss. You keep the muscle that keeps your body burning energy.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FatNotMuscle

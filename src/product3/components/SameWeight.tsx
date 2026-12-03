import React, { useState } from 'react'

import '../stylesheets/same-weight.css'

/* "Same weight. A different body." (2026-11-27). The idea and layout come
 * from tonum.com/products/motus ("The science of looking leaner"): a slider
 * for how much you lose, two bars for where it comes from, and muscle beside
 * fat to show fat takes twice the space. Drawn in the Seed look of the rest
 * of /light (Suisse Intl, ink #292923, #f1f0eb panels, 28px corners).
 *
 * Measured on Tonum at 1459px: 80px section padding, copy column 581px,
 * visual column 639px; slider 5 to 40 lbs, default 20; bar fill grows with
 * the pounds (lbs / 40), the split inside it stays fixed.
 *
 * Numbers: LIGHT row = lean mass unchanged on DEXA in the 12-week SC-01
 * trial (approved_claims.md), so all of it is fat. GLP-1 row = up to 50% muscle,
 * the figure the study text on /light uses (Steffen 2026-11-27). Images are our own
 * renders (~/light-imagery/same-weight/, GPT Image 2.6, 2026-11-27). */

const MIN = 5
const MAX = 40
const GLP_LEAN = 0.5

function SameWeight() {
    const [lbs, setLbs] = useState(15)
    const fill = `${(lbs / MAX) * 100}%`
    const pct = ((lbs - MIN) / (MAX - MIN)) * 100
    const glpMuscle = Math.round(lbs * GLP_LEAN)

    return (
        <section className="sw" aria-labelledby="sw-title">
            <div className="sw-inner">
                <div className="sw-copy">
                    <p className="sw-pill">Why fat, not muscle</p>
                    <h2 id="sw-title" className="sw-title">Same weight. A&nbsp;different body.</h2>
                    <p className="sw-lead">A pound of fat takes up twice the space of a pound of muscle. Slide to see where your weight comes from.</p>

                    <div className="sw-control">
                        <label htmlFor="sw-range" className="sw-label">If you lose</label>
                        <p className="sw-figure" aria-hidden="true">{lbs}<span> lbs</span></p>
                        <input
                            id="sw-range"
                            className="sw-range"
                            type="range"
                            min={MIN}
                            max={MAX}
                            step={1}
                            value={lbs}
                            onChange={e => setLbs(Number(e.target.value))}
                            aria-valuetext={`${lbs} pounds`}
                            style={{ '--sw-pct': `${pct}%` } as React.CSSProperties}
                        />
                    </div>

                    <div className="sw-card">
                        <div className="sw-row">
                            <p className="sw-row-label"><b>With LIGHT</b> all {lbs} lbs from fat<sup>*</sup></p>
                            <div className="sw-bar"><div className="sw-fill" style={{ width: fill }}>
                                <span className="sw-seg sw-seg--fat" style={{ width: '100%' }} />
                            </div></div>
                        </div>
                        <div className="sw-row sw-row--glp">
                            <p className="sw-row-label"><b>GLP-1 shots</b> up to {glpMuscle} lbs could be muscle<sup>**</sup></p>
                            <div className="sw-bar"><div className="sw-fill" style={{ width: fill }}>
                                <span className="sw-seg sw-seg--fat" style={{ width: `${(1 - GLP_LEAN) * 100}%` }} />
                                <span className="sw-seg sw-seg--muscle" style={{ width: `${GLP_LEAN * 100}%` }} />
                            </div></div>
                        </div>
                        <ul className="sw-key" aria-hidden="true">
                            <li><i className="sw-seg--fat" />Fat</li>
                            <li><i className="sw-seg--muscle" />Muscle</li>
                        </ul>
                    </div>
                </div>

                <div className="sw-visual">
                    <figure className="sw-tile">
                        <span className="sw-tag">Muscle</span>
                        <div className="sw-art"><img src="/images/same-weight-muscle.webp" alt="A small, dense bundle of muscle" width={1200} height={800} loading="lazy" decoding="async" /></div>
                        <figcaption>
                            <b>Dense</b>
                            Burns energy, even at rest.
                        </figcaption>
                    </figure>
                    <figure className="sw-tile">
                        <span className="sw-tag">Fat</span>
                        <div className="sw-art"><img src="/images/same-weight-fat.webp" alt="A larger, puffy cluster of fat cells" width={1200} height={800} loading="lazy" decoding="async" /></div>
                        <figcaption>
                            <b>Twice the space</b>
                            Same weight, more of you.
                        </figcaption>
                    </figure>
                </div>

                <p className="sw-close">You lose fat. So you look better, not just weigh less.</p>

                <div className="sw-notes">
                    <p>*In the 12-week SC-01<sup>®</sup> trial, DEXA scans showed lean mass unchanged.</p>
                    <p>**Published research on GLP-1 injections. Illustration, not to scale. Results vary.</p>
                </div>
            </div>
        </section>
    )
}

export default SameWeight

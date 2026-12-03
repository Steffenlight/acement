import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../stylesheets/inside-sc01.css'

/* "What's inside" section in Seed's layout (seed.com/daily-synbiotic, the
 * strains + ingredients block), 2026-11-24. Big headline, link top right,
 * the tablet photo left; on the right four expandable rows (the same four
 * benefits as BenefitsBand, each with how it works; the first starts open)
 * and a grid of line-icon badges. The four mechanism steps live on /science.
 *
 * Badges are only things we can stand behind: no stimulants / caffeine are
 * on the ingredients panel, "hormone-free" matches /science, "third-party tested"
 * is on the formula panel, and the clinical study is studyData.ts. */

const BENEFITS = [
    { name: 'Fewer cravings', body: 'SC-01® naturally activates GLP-1, the signal that tells your brain you have had enough. It lasts longer in your blood, so food noise stays quiet between meals. In the trial, people reported 78% fewer cravings.*' },
    { name: 'Fuller, faster', body: 'GLP-1 slows how fast your stomach empties. Food stays with you longer, so a smaller meal feels like enough. In the trial, people ate about 790 fewer calories a day.*' },
    { name: 'Better body composition', body: 'When you feel full and eat less, your body turns to stored fat for energy. In the 12-week trial, DEXA scans showed 3.8% less body fat and no muscle loss.*' },
    { name: 'Better metabolic health', body: 'Muscle burns energy even at rest. When weight loss takes muscle, your body burns less. SC-01® left muscle in place in the trial, so your body keeps burning energy as you get leaner.*' },
]

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const slash = <path d="M8 8l24 24" {...S} />

const BADGES: Array<{ label: string; icon: React.ReactNode }> = [
    { label: 'No Stimulants', icon: <><path d="M22 9l-7 12h6l-3 10 8-13h-6l2-9z" {...S} />{slash}</> },
    { label: 'No Caffeine', icon: <><path d="M12 17h13v7a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-7z M25 19h2a3 3 0 0 1 0 6h-2" {...S} />{slash}</> },
    { label: 'Hormone-Free', icon: <><path d="M14 14l4-2 4 2v5l-4 2-4-2z M22 19l4 2v5l-4 2-4-2v-5" {...S} />{slash}</> },
    { label: 'No Needles', icon: <><path d="M26 10l4 4 M28 12l-11 11-3-3 11-11 M14 20l-4 4 2 2 M12 26l-2 2" {...S} />{slash}</> },
    { label: 'No Prescription', icon: <><path d="M14 11v14 M14 11h5a3.5 3.5 0 0 1 0 7h-5 M18 18l8 9 M26 21l-6 6" {...S} />{slash}</> },
    { label: 'Third-Party Tested', icon: <><path d="M20 9l9 4v6c0 6-4 10-9 12-5-2-9-6-9-12v-6z" {...S} /><path d="M15.5 20l3 3 6-6" {...S} /></> },
    { label: 'Yeast-Derived Peptide', icon: <><circle cx="17" cy="21" r="6" {...S} /><circle cx="25" cy="14" r="4" {...S} /><circle cx="16" cy="20" r="1.2" fill="currentColor" /><circle cx="19" cy="23" r="1" fill="currentColor" /></> },
    { label: 'Two Tablets a Day', icon: <><rect x="10" y="13" width="9" height="16" rx="4.5" {...S} /><rect x="21" y="11" width="9" height="16" rx="4.5" {...S} transform="rotate(20 25.5 19)" /></> },
    { label: 'Clinically Studied', icon: <><path d="M17 10h6 M18 10v8l-6 10a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3l-6-10v-8" {...S} /><path d="M14.5 24h11" {...S} /></> },
]

function Plus({ open }: { open: boolean }) {
    return (
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            {!open && <path d="M10 3v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
        </svg>
    )
}

/* The photo slot swaps between the tablet and our Supplement Facts label
 * (2026-11-27): tablet holds 2 seconds, the label 4 (people need time to read
 * it), with a soft blur crossfade between. Stays on the tablet for reduced
 * motion. */
const TABLET_MS = 2000
const LABEL_MS = 4000
const FADE_MS = 900

function useSwap() {
    const [label, setLabel] = useState(false)
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const t = window.setTimeout(() => setLabel(v => !v), (label ? LABEL_MS : TABLET_MS) + FADE_MS)
        return () => window.clearTimeout(t)
    }, [label])
    return label
}

/* The label as live text (2026-11-27), matching the bottle's Supplement Facts
 * panel, with "Peptide" added to the ingredient name. */
function SupplementFacts() {
    return (
        <div className="isc-label" role="img" aria-label="Supplement Facts: serving size 2 tablets, 30 servings per container, Saccharomyces Cerevisiae Peptide 01 500mg, daily value not established. Other ingredients: microcrystalline cellulose, maltodextrin, D-mannitol.">
            <div className="isc-sf-box" aria-hidden="true">
                <div className="isc-sf-title">Supplement Facts</div>
                <div className="isc-sf-sec"><div>Serving Size: 2 Tablets</div><div>Servings Per Container: 30</div></div>
                <div className="isc-sf-sec isc-sf-head"><span>Amount Per Serving</span><span>%DV</span></div>
                <div className="isc-sf-sec isc-sf-item"><span>Saccharomyces Cerevisiae Peptide 01</span><span>500mg</span><span>**</span></div>
                <div className="isc-sf-sec isc-sf-note">**Daily Value (DV) not established</div>
            </div>
            <p className="isc-sf-other" aria-hidden="true">Other ingredients: Microcrystalline Cellulose, Maltodextrin, D-Mannitol.</p>
        </div>
    )
}

function InsideSC01() {
    const [open, setOpen] = useState<number | null>(0)
    const showLabel = useSwap()
    return (
        <section className="isc" aria-labelledby="isc-title">
            <div className="isc-top">
                <h2 id="isc-title" className="isc-title">A yeast-derived peptide that naturally activates GLP-1*</h2>
                <Link to="/science" className="isc-link">Read the science <span aria-hidden="true">→</span></Link>
            </div>
            <div className="isc-grid">
                <div className="isc-media" data-show={showLabel ? 'label' : 'tablet'}>
                    <img className="isc-tablet" src="/images/light-tablet.webp" alt="One LIGHT SC-01 tablet on a white dish" loading="lazy" width={1509} height={2000} />
                    <SupplementFacts />
                </div>
                <div className="isc-info">
                    <ul className="isc-rows">
                        {BENEFITS.map((s, i) => (
                            <li key={s.name} className="isc-row" data-open={open === i}>
                                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                                    <span className="isc-row__name">{s.name}</span>
                                    <Plus open={open === i} />
                                </button>
                                <div className="isc-row__panel"><div><p>{s.body}</p></div></div>
                            </li>
                        ))}
                    </ul>
                    <ul className="isc-badges">
                        {BADGES.map(b => (
                            <li key={b.label}>
                                <span className="isc-badge__icon"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5" {...S} />{b.icon}</svg></span>
                                <span className="isc-badge__label">{b.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default InsideSC01

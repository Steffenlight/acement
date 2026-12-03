import React from 'react'
import type { JSX } from 'react/jsx-runtime'
import { Link } from 'react-router-dom'


/* Panel content for the product accordion, LIGHT SC-01® (2026-10-30).
 *
 * Replaced the ACE MEN panels (testosterone, eight-ingredient formula, five
 * capsules a day), which were still showing on the LIGHT page.
 *
 * The study figures come from studyData.ts, the same source as the study
 * drawer and the grey results box, so the three cannot disagree.
 *
 * NOTE: the excipients and the tablet count per bottle are not confirmed by
 * the manufacturer yet. "60 tablets" follows from two a day for a 30-day
 * supply; check it against the final label before launch. */

const INGREDIENTS: Array<{ name: string; dose: string; note: string }> = [
    { name: 'SC-01®', dose: 'Per 2 tablets', note: 'Yeast-derived peptide (Saccharomyces cerevisiae)' },
]


function BenefitsPanel() {
    return (
        <>
            <p>
                Lose fat, not muscle. In a 12-week, randomized, placebo-controlled{' '}
                {/* Opens the same study drawer as the buy-box bullet (Steffen
                    2026-12-03); HeroSeed listens for this event. */}
                <button type={'button'} className={'glb-study'} aria-haspopup={'dialog'}
                    onClick={() => window.dispatchEvent(new Event('light:open-study'))}>study</button>, adults taking two LIGHT tablets a day lost 12 lbs on average,
                against 2.4 lbs on placebo. DEXA scans showed the weight that came off
                was fat: 3.8% less body fat and no muscle lost. On GLP-1 injections, up
                to 50% of the weight lost can be muscle. That matters: muscle burns
                energy, even when you rest. Lose it and your body burns less fat. Keep
                it and you look toned, not just skinny.
            </p>
            <ul className={"ac-formula"}>
                <li className={"ac-formula__row"}><span className={"ac-formula__name"}>Fewer cravings</span><span className={"ac-formula__note"}>Quieter food noise between meals</span></li>
                <li className={"ac-formula__row"}><span className={"ac-formula__name"}>Fuller faster</span><span className={"ac-formula__note"}>A meal feels like enough sooner</span></li>
                <li className={"ac-formula__row"}><span className={"ac-formula__name"}>Better body composition</span><span className={"ac-formula__note"}>Less fat, same muscle. You look leaner, not just skinnier</span></li>
                <li className={"ac-formula__row"}><span className={"ac-formula__name"}>Better metabolic health</span><span className={"ac-formula__note"}>Keeping your muscle keeps your body burning energy, even at rest</span></li>
            </ul>
            <p className={"ac-panel__note"}>
                These statements have not been evaluated by the Food and Drug
                Administration. This product is not intended to diagnose, treat, cure or
                prevent any disease.
            </p>
        </>
    )
}


function PeptidePanel() {
    return (
        <>
            <p>
                SC-01® is a peptide derived from a science backed yeast strain
                (Saccharomyces cerevisiae). It is not built by synthetic chemistry, and it
                contains no hormone.
            </p>
            <p>
                Once swallowed, it is switched on by your body's own enzymes and naturally
                activates the GLP-1 and GIP pathways, the signals that tell your brain you
                are full. That is what biomimetic means: it works with what your body
                already does instead of overriding it.
            </p>
            <ul className={"ac-formula"}>
                {INGREDIENTS.map(row => (
                    <li className={"ac-formula__row"} key={row.name}>
                        <span className={"ac-formula__name"}>{row.name}</span>
                        <span className={"ac-formula__dose"}>{row.dose}</span>
                        {row.note && <span className={"ac-formula__note"}>{row.note}</span>}
                    </li>
                ))}
            </ul>
            <p className={"ac-panel__note"}>
                One active ingredient. No stimulants, no caffeine. Made in a cGMP
                facility, and every batch is third-party tested.
            </p>
        </>
    )
}


function HowToUsePanel() {
    return (
        <>
            <p>
                Two tablets a day, with water. Take them at the same time each day,
                whenever you will remember. One bottle holds 60 tablets, a 30-day supply.
            </p>
            <p>
                Most people notice fewer cravings and feel full sooner within the first
                weeks. The study ran for 12 weeks, so give it a full three months before
                judging the result.
            </p>
            <p className={"ac-panel__note"}>
                Not for use by anyone under 18, or by women who are pregnant or nursing.
                If you take a GLP-1 medication or other prescription medicine, or have a
                medical condition, speak to your doctor before starting.
            </p>
        </>
    )
}


function SideEffectsPanel() {
    return (
        <>
            <p>
                SC-01® is derived from a food-safe yeast strain. It works
                with your body's own GLP-1 and GIP signals at natural levels, rather than
                adding a synthetic hormone at drug doses. No stimulants, no caffeine.
            </p>
            <p className={"ac-panel__note"}>
                Not for anyone under 18, or for women who are pregnant or nursing. If you
                take a GLP-1 medication or other prescription medicine, or have a medical
                condition, speak to your doctor before starting.
            </p>
            <p>
                <Link to={"/science"} style={{ color: 'inherit', textDecoration: 'underline' }}>
                    Read our medical and scientific statement
                </Link>
            </p>
        </>
    )
}


export const PANELS: Record<string, () => JSX.Element> = {
    'Clinically proven benefits': BenefitsPanel,
    'What is LIGHT SC-01®?': PeptidePanel,
    'How to use': HowToUsePanel,
    'Are there side effects?': SideEffectsPanel,
}

export default PANELS

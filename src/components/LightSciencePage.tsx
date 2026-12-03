import React from 'react'
import { Link } from 'react-router-dom'
import { PageShell } from './AcementSite.tsx'
import '../stylesheets/science-seed.css'
import { STUDY } from '../product3/components/studyData.ts'

/* Medical and scientific statement for LIGHT SC-01®, at /science.
 *
 * Structure follows evolvlife.com/pages/medical-and-scientific-statement
 * (copy saved in ~/light-competitors/evolv/snapshots/). SC-01 is made the
 * same way as Evolv's EV1 Peptide (Steffen, 2026-11-24), so the production
 * and mechanism sections describe the same process in our own words.
 *
 * Left out on purpose until the supplier confirms them for SC-01: Evolv's
 * animal toxicology (14/90-day, NOAEL, IV at 18,000x), allergen screen and
 * lab assays. Those are Evolv's studies, not ours. The trial figures come
 * from studyData.ts so this page cannot disagree with the product page.
 *
 * Look: seed.com style to match /light (stylesheets/science-seed.css). */

type Section = { id: string; heading: string; body: React.ReactNode }

const placebo = STUDY.results.chart.bars.find(b => !b.accent)?.value
const light = STUDY.results.chart.bars.find(b => b.accent)?.value

const SECTIONS: Section[] = [
    {
        id: 'statement-1',
        heading: 'Introduction',
        body: <>
            <p>LIGHT SC-01® is a daily tablet built to naturally activate the GLP-1 and GIP pathways your body already uses. Its active ingredient, SC-01®, is a peptide derived from a science backed yeast strain.</p>
            <p>This page covers what SC-01® is, how it is made, how it works in the body, and what our clinical study found. LIGHT is a dietary supplement, not a drug.</p>
        </>,
    },
    {
        id: 'statement-2',
        heading: 'What SC-01® is and how it is made',
        body: <>
            <p>SC-01® is a bioengineered peptide derived from <em>Saccharomyces cerevisiae</em>, a food-safe yeast. It is not built by synthetic chemistry, the way injected GLP-1 drugs are.</p>
            <p>Nothing synthetic is added to make it last longer in the blood.</p>
            <p>The yeast is grown through fermentation and processed into the powder that goes into each tablet.</p>
            <p>SC-01® is biomimetic: it is designed to work with biology the body already has. It was built to survive being swallowed, attach to the gut lining, be switched on by the body's own enzymes, and then act on GLP-1 and GIP receptors.</p>
            <div className="sc-card">
                <h3>What it is not</h3>
                <ul>
                    <li>It is not a GLP-1 drug, and it is not an injection.</li>
                    <li>It does not contain the GLP-1 hormone.</li>
                </ul>
            </div>
            <figure className="sc-founder">
                <img src="/images/highlights/founder-nina-color.jpg" alt="Portrait of Nina Berg" loading="lazy" width={776} height={970} />
                <figcaption><b>Nina Berg</b><span>Molecular biologist and creator of SC-01®.</span></figcaption>
            </figure>
        </>,
    },
    {
        id: 'statement-3',
        heading: 'Product category',
        body: <>
            <p>LIGHT SC-01® is a dietary supplement taken by mouth as two tablets a day. It is not a prescription medicine.</p>
            <p>SC-01® is a new dietary ingredient, meaning it was not sold in food or supplements before the current US rules for dietary ingredients came into force.</p>
        </>,
    },
    {
        id: 'statement-4',
        heading: 'How it works',
        body: <>
            <figure className="sc-figure sc-figure--peptide">
                <img src="/images/study-cells-wide.webp" alt="Cells under a microscope" loading="lazy" width={1790} height={1432} />
            </figure>
            <p>SC-01® goes into the body inactive and is switched on along the way. In four steps:</p>
            <ol className="sc-steps">
                <li><i>1</i><strong>It attaches to the gut.</strong> Once the tablet dissolves, SC-01® binds to cells in the lining of the intestine.</li>
                <li><i>2</i><strong>It is switched on.</strong> As it passes through those cells, the body's own enzymes cut it into its active form.</li>
                <li><i>3</i><strong>It stays in circulation.</strong> The active peptide binds to albumin, the most common protein in the blood, which keeps it working for longer.</li>
                <li><i>4</i><strong>It activates GLP-1 and GIP receptors</strong> in the brain, gut and pancreas. These are the signals that slow how fast the stomach empties and tell the brain you have had enough.</li>
            </ol>
            <p>This is why people report fewer cravings, quieter food noise and feeling full sooner, without a restrictive diet.</p>
        </>,
    },
    {
        id: 'statement-5',
        heading: 'Clinical study',
        body: <>
            <p>{STUDY.methods.paragraphs[0]}</p>
            <p>{STUDY.methods.paragraphs[1]}</p>
            <div className="sc-results">
                <div><b>{light} lbs</b><span>Body weight: {light} lbs lost on average with SC-01®, against {placebo} lbs on placebo, over 12 weeks.</span></div>
                <div><b>−3.8%</b><span>Body fat fell by 3.8%. DEXA scans showed lean mass unchanged, so the weight that came off was fat, not muscle.</span></div>
                <div><b>78%</b><span>Participants ate around 790 fewer calories a day and reported 78% fewer food cravings.</span></div>
            </div>
            <p>The study is {STUDY.published.status.toLowerCase()} the <em>{STUDY.published.journal}</em>. Full details are on the <Link to="/light">product page</Link> under "See study details".</p>
        </>,
    },
    {
        id: 'statement-6',
        heading: 'Why keeping muscle matters',
        body: <>
            <p>On GLP-1 injections, up to half of the weight lost can be muscle. Muscle burns energy even at rest, so losing it slows how much fat the body burns, and it is what makes you look toned rather than just smaller.</p>
            <p>SC-01® was designed to work with the body's own signals at natural levels, rather than flooding the system with a synthetic hormone. In our study the weight that came off was fat.</p>
        </>,
    },
    {
        id: 'statement-7',
        heading: 'Safety',
        body: <>
            <ul>
                <li>Derived from a food-safe yeast. People have eaten <em>Saccharomyces cerevisiae</em> safely for thousands of years.</li>
                <li>SC-01® works with the body's own GLP-1 and GIP signals at natural levels, rather than adding a synthetic hormone at drug doses.</li>
                <li>No stimulants and no caffeine.</li>
                <li>Made in a cGMP facility, and every batch is third-party tested.</li>
            </ul>
            <p>Not for anyone under 18, or for women who are pregnant or nursing. If you take a GLP-1 medication or other prescription medicine, or have a medical condition, speak to your doctor before starting.</p>
        </>,
    },
    {
        id: 'statement-8',
        heading: 'For doctors',
        body: <>
            <div className="sc-card">
                <dl className="sc-sheet">
                    <div><dt>Category</dt><dd>Dietary supplement, not a drug.</dd></div>
                    <div><dt>Active</dt><dd>SC-01®, a yeast-derived peptide. Contains no GLP-1 hormone.</dd></div>
                    <div><dt>Mechanism</dt><dd>Engages the gut lining, is activated by endogenous enzymes, binds albumin, and activates GLP-1 and GIP receptors.</dd></div>
                    <div><dt>Dose</dt><dd>Two tablets a day, taken by mouth.</dd></div>
                    <div><dt>Intended use</dt><dd>Daily support for appetite regulation, healthy body composition and metabolic health.</dd></div>
                </dl>
            </div>
            <p>Questions from clinicians: <a href="mailto:support@lighthealth.co">support@lighthealth.co</a></p>
        </>,
    },
    {
        id: 'statement-9',
        heading: 'Frequently asked questions',
        body: <div className="sc-faq">
            <details open><summary>Is SC-01® a drug?</summary>
                <p>No. SC-01® is a new dietary ingredient in LIGHT, a dietary supplement. It is not a drug and not an injection.</p></details>
            <details><summary>What is SC-01® made of?</summary>
                <p>A peptide derived from a food-safe yeast, <em>Saccharomyces cerevisiae</em>. It is not built by synthetic chemistry and contains no hormone.</p></details>
            <details><summary>Does it contain GLP-1?</summary>
                <p>No. It contains no hormone. It activates the GLP-1 and GIP pathways your body already has.</p></details>
        </div>,
    },
]

function LightSciencePage() {
    const [active, setActive] = React.useState(SECTIONS[0].id)

    React.useEffect(() => {
        document.title = 'Medical and scientific statement | LIGHT'
        const hash = window.location.hash.slice(1)
        if (hash) document.getElementById(hash)?.scrollIntoView()

        // Contents highlight: the last section whose top has passed 40% of the screen.
        const onScroll = () => {
            const line = window.innerHeight * 0.4
            let current = SECTIONS[0].id
            for (const s of SECTIONS) {
                const el = document.getElementById(s.id)
                if (el && el.getBoundingClientRect().top <= line) current = s.id
            }
            setActive(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <PageShell>
            <div className="sc">
                <header className="sc-hero">
                    <span className="sc-pill">Science</span>
                    <h1>LIGHT SC-01® medical and scientific statement</h1>
                    <p className="sc-lead">How SC-01® is made, how it works, and what the research shows.</p>
                    <p className="sc-date">Last updated 24 November 2026</p>
                </header>

                <figure className="sc-hero-media">
                    <img src="/images/light-tablet-fade.webp" alt="One white LIGHT SC-01® tablet on a white dish" width={1200} height={1200} fetchPriority="high" />
                </figure>

                <div className="sc-stats">
                    <div className="sc-stat"><b>{light} lbs</b><span>lost on average in 12 weeks, against {placebo} lbs on placebo</span></div>
                    <div className="sc-stat"><b>−3.8%</b><span>body fat, with lean mass unchanged on DEXA scans</span></div>
                    <div className="sc-stat"><b>78%</b><span>fewer food cravings reported</span></div>
                </div>

                <div className="sc-body">
                    <nav className="sc-toc" aria-label="Contents">
                        <p>Contents</p>
                        <ol>
                            {SECTIONS.map(s => (
                                <li key={s.id}>
                                    <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>{s.heading}</a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                    <div>
                        {SECTIONS.map(s => (
                            <section key={s.id} id={s.id} className="sc-section">
                                <h2>{s.heading}</h2>
                                {s.body}
                            </section>
                        ))}
                    </div>
                </div>

                <div className="sc-cta">
                    <h2>Lose fat, not muscle.</h2>
                    <p>Two tablets a day. Backed by a 12-week clinical study.</p>
                    <Link to="/light" className="sc-btn sc-btn--ghost">Shop LIGHT</Link>
                </div>

                <div className="sc-disclaimer">
                    <p>These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</p>
                </div>
            </div>
        </PageShell>
    )
}

export default LightSciencePage

import React, { useEffect, useState } from 'react'
import TraceLine from '../../components/TraceLine.tsx'

import { checkoutUrlFor } from '../../lib/shopifyCart.ts'

import heroImg from '/images/light-hero-v3.webp'
import handImg from '/images/light-hand-v2.webp'
import tabletImg from '/images/light-tablet-wide.webp'
import cellsImg from '/images/study-cells.webp'
import founderImg from '/images/light-portrait.webp'
import reviewImg from '/images/review-braids-v2.webp'


/* Top of /light-v3 (2026-11-10), after systemlabs.com's treatment pages:
 * the photo full-bleed on the left, a black panel on the right with one
 * narrow column centred in it. The panel is cut to what that layout
 * carries: supply chips, title, one line, one sentence, one white button,
 * a rotating check line and three questions. Reviews, benefit rows and the
 * long accordion stay further down the page. Styles in
 * ../stylesheets/hero-v3.css. Plans, prices and checkout match /light. */


/* Same photos as the /light gallery, shown plain here: the panel already
 * carries the words. Small squares along the bottom of the photo swap it. */
const PHOTOS = [
    { src: heroImg, alt: 'LIGHT SC-01, 60 tablets', pos: '50% 55%' },
    { src: handImg, alt: 'LIGHT SC-01 held at the waist', pos: '50% 50%' },
    { src: tabletImg, alt: 'A single LIGHT SC-01 tablet', pos: '50% 60%' },
    { src: cellsImg, alt: 'Cells under a microscope', pos: '50% 50%' },
    { src: founderImg, alt: 'Nina Berg, creator of SC-01', pos: '50% 25%' },
    { src: reviewImg, alt: 'A LIGHT customer', pos: '50% 30%' },
]

/* The two supply tiers, laid out like /light's SubscriptionSelector: name
 * and per-4-week price on the left, saving and total on the right, delivery
 * rows under the selected one. Same numbers as SupplyPrice. */
const PLANS = {
    m3: {
        name: '3-month supply', perMonth: '$99', total: '$297', was: '$375', save: 'Save 25%',
        badge: 'Clinically recommended', cadence: '3 boxes delivered every 12 weeks',
        renew: '$297 today, then $297 every 12 weeks',
    },
    m1: {
        name: '1-month supply', perMonth: '$125', total: '$125',
        cadence: '1 box delivered every 4 weeks',
        renew: '$125 today, then $125 every 4 weeks',
    },
} as const

type Tier = keyof typeof PLANS

const CHECKS = [
    '90-day money-back guarantee',
    'Free shipping on your first order',
    'Two tablets a day, no needle',
]

/* Supplement language throughout: supports, never treats. */
const FAQ = [
    {
        q: 'What is LIGHT?',
        a: 'Two tablets a day, built on SC-01, a peptide made by fermentation that supports your body’s own GLP-1 pathway. No needle, no synthetic hormone.',
    },
    {
        q: 'How does SC-01 work?',
        a: 'It works with the gut signals that tell you you’ve had enough, so cravings go quiet, fullness comes sooner and energy stays steady.',
    },
    {
        q: 'How do I take it?',
        a: 'Two tablets a day with water. Most people notice cravings settle in the first weeks.',
    },
]


// Component

function HeroSplitV3() {
    const [tier, setTier] = useState<Tier>('m3')
    const [photo, setPhoto] = useState(0)
    const plan = PLANS[tier]

    return (
        <section className={'pv3'}>
            <div className={'pv3-media'}>
                <img
                    src={PHOTOS[photo].src}
                    alt={PHOTOS[photo].alt}
                    style={{ objectPosition: PHOTOS[photo].pos }}
                    fetchPriority={photo === 0 ? 'high' : undefined}
                />
                <div className={'pv3-thumbs'} role={'tablist'} aria-label={'Product images'}>
                    {PHOTOS.map((p, i) => (
                        <button
                            key={p.src}
                            type={'button'}
                            role={'tab'}
                            aria-selected={i === photo}
                            aria-label={p.alt}
                            className={'pv3-thumb'}
                            onClick={() => setPhoto(i)}
                        >
                            <img src={p.src} alt={''} loading={'lazy'} style={{ objectPosition: p.pos }} />
                        </button>
                    ))}
                </div>
            </div>

            <div className={'pv3-panel'}>
                <div className={'pv3-col'}>
                    {/* /light's social-proof pill (customers-pill.css), recoloured
                        for the black panel in hero-v3.css. */}
                    <p className={'cp pv3-cp'}>
                        <span className={'cp-avatars'} aria-hidden={'true'}>
                            <img src={'/images/customers/avatar-01.webp'} alt={''} width={24} height={24} />
                            <img src={'/images/customers/avatar-02.webp'} alt={''} width={24} height={24} />
                            <img src={'/images/customers/avatar-03.webp'} alt={''} width={24} height={24} />
                        </span>
                        Join +60 000 happy customers
                    </p>

                    <div className={'pv3-row pv3-row--title'}>
                        <h1 className={'pv3-title'}>GLP-1</h1>
                    </div>
                    <div className={'pv3-row'}>
                        <p className={'pv3-line'}>Oral peptide</p>
                        <span className={'pv3-tag'}>Daily supplement</span>
                    </div>

                    <p className={'pv3-desc'}>
                        <span className={'pv3-tri'} aria-hidden={'true'}>▸</span>
                        Quiets cravings and helps you feel full sooner, working with your body instead of overriding it.
                    </p>

                    <PlanList tier={tier} onSelect={setTier} />

                    <CheckoutButton tier={tier} plan={plan} />

                    <Ticker />

                    <Faq />

                    <p className={'pv3-fine'}>
                        {plan.renew} until you cancel.
                    </p>
                </div>
            </div>
        </section>
    )
}


// Subcomponents

function PlanList({ tier, onSelect }: { tier: Tier; onSelect: (t: Tier) => void }) {
    return (
        <div className={'pv3-plans'} role={'radiogroup'} aria-label={'Supply'}>
            {(Object.keys(PLANS) as Tier[]).map(id => {
                const p = PLANS[id]
                const on = tier === id
                return (
                    <button
                        key={id}
                        type={'button'}
                        role={'radio'}
                        aria-checked={on}
                        className={'pv3-plan' + (on ? ' is-on' : '')}
                        onClick={() => onSelect(id)}
                    >
                        {'badge' in p ? <span className={'pv3-plan-badge'}>{p.badge}</span> : null}
                        <span className={'pv3-plan-main'}>
                            <span className={'pv3-plan-dot'} aria-hidden={'true'} />
                            <span className={'pv3-plan-left'}>
                                <span className={'pv3-plan-name'}>{p.name}</span>
                                <span className={'pv3-plan-per'}>{p.perMonth}<small>/4 wks</small></span>
                            </span>
                            <span className={'pv3-plan-right'}>
                                {'save' in p ? <span className={'pv3-plan-save'}>{p.save}</span> : null}
                                <span className={'pv3-plan-total'}>
                                    <strong>{p.total}</strong>
                                    {'was' in p ? <s>{p.was}</s> : null}
                                </span>
                            </span>
                        </span>
                        {on ? (
                            <span className={'pv3-plan-details'}>
                                <span>{p.cadence}</span>
                                <span>Skip, pause or cancel anytime</span>
                            </span>
                        ) : null}
                    </button>
                )
            })}
        </div>
    )
}

function CheckoutButton({ tier, plan }: { tier: Tier; plan: (typeof PLANS)[Tier] }) {
    const [busy, setBusy] = useState(false)
    async function go() {
        if (busy) return
        setBusy(true)
        try {
            window.location.href = await checkoutUrlFor(tier)
        } catch (error) {
            console.error(error)
            alert('Checkout is unavailable right now. Please try again in a moment.')
            setBusy(false)
        }
    }
    // ob-cta so the sticky strip (StickyCta) tracks this button.
    return (
        <button type={'button'} className={'pv3-cta ob-cta'} onClick={go} disabled={busy} aria-busy={busy}>
            {/* The home hero CTA's travelling streak of light. */}
            <TraceLine />
            <span className={'pv3-cta-label'}>Get started</span>
            <span className={'pv3-cta-sep'} aria-hidden={'true'} />
            <span className={'pv3-cta-price'}>
                <strong>{plan.total}</strong>
                <span>today</span>
            </span>
            <span className={'pv3-cta-play'} aria-hidden={'true'}>▶</span>
        </button>
    )
}

/* One reassurance at a time, swapped every 3 seconds. Holds on the first
 * line for reduced motion. */
function Ticker() {
    const [i, setI] = useState(0)
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const t = window.setInterval(() => setI(n => (n + 1) % CHECKS.length), 3000)
        return () => window.clearInterval(t)
    }, [])
    return (
        <p className={'pv3-check'} aria-live={'polite'}>
            <span className={'pv3-check-icon'} aria-hidden={'true'}>
                <svg viewBox={'0 0 16 16'}><circle cx={8} cy={8} r={8} fill={'currentColor'} /><path d={'M4.5 8.2l2.3 2.3 4.7-4.8'} fill={'none'} stroke={'#000'} strokeWidth={1.8} strokeLinecap={'round'} strokeLinejoin={'round'} /></svg>
            </span>
            <span key={i} className={'pv3-check-text'}>{CHECKS[i]}</span>
        </p>
    )
}

function Faq() {
    const [open, setOpen] = useState<number | null>(null)
    return (
        <div className={'pv3-faq'}>
            {FAQ.map((f, i) => {
                const on = open === i
                return (
                    <div key={f.q} className={'pv3-faq-item' + (on ? ' is-open' : '')}>
                        <button type={'button'} className={'pv3-faq-q'} aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
                            <span className={'pv3-faq-n'}>{String(i + 1).padStart(2, '0')}</span>
                            <span className={'pv3-faq-text'}>{f.q}</span>
                            <span className={'pv3-faq-arrow'} aria-hidden={'true'}>▼</span>
                        </button>
                        {on ? <p className={'pv3-faq-a'}>{f.a}</p> : null}
                    </div>
                )
            })}
        </div>
    )
}


export default HeroSplitV3

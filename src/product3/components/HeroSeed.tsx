import React, { useEffect, useState } from 'react'
import TraceLine from '../../components/TraceLine.tsx'
import ResearchDrawer from './ResearchDrawer.tsx'
import MediaGallery from './MediaGallery.tsx'
import Accordion from './Accordion.tsx'
import GlowBullets from './GlowBullets.tsx'
import { UrgencyLine } from './SubscriptionSelector.tsx'
import { OFFER } from '../../lib/offer.ts'
import { checkoutUrlFor } from '../../lib/shopifyCart.ts'
import { REVIEW_AVERAGE, REVIEW_COUNT } from './reviewStats.ts'
import '../../stylesheets/hero-seed.css'

/* Seed-style copy of the hero's text column (2026-11-23), placed under the
 * real hero so Steffen can compare the two. Same offer, framed as
 * "get 3, pay for 2" at first; the tag reads "1 month free" since
 * 2026-11-27 (Steffen), matching the announcement bar.
 * Full section: the real gallery on the left (2026-11-23), copy on the
 * right, in the same layout wrappers as the real hero. Uses the same checkout and consent line as the
 * real buy box. */

// Same three as the real hero's BenefitsList. The * points at the FDA line.
// Third line is the study result, so the study pill right under it reads as
// its source (Steffen 2026-11-23). 12 lbs matches studyData / the drawer.
// 2026-12-03 (Steffen): the description paragraph became the first bullet,
// so the column reads as four scannable points. No * on it: it says what the
// product is, not what it does.
const BENEFITS = [
    'Natural oral peptide, no injections',
    'Lose fat, not muscle',
    'Curb cravings and regulate appetite',
    '12 lbs lost in clinical study',
]


type Plan = {
    id: 'm3' | 'm1'
    name: string
    tag?: string
    price: number
    was?: number
    perBox: number
    lines: string[]
}

const RENEWAL: Record<Plan['id'], { price: number; every: string }> = {
    m3: { price: OFFER.m3.renewal, every: OFFER.m3.every },
    m1: { price: OFFER.m1.renewal, every: OFFER.m1.every },
}

const PLANS: Plan[] = [
    {
        id: 'm3',
        name: '3-month supply',
        tag: '1 month free',
        price: OFFER.m3.firstOrder,
        was: OFFER.m3.list,
        perBox: Math.round(OFFER.m3.firstOrder / OFFER.m3.boxes),
        // Renewal ($297 every 12 weeks) lives in the consent line under the
        // button, not here (Steffen 2026-11-23: too many numbers in the card).
        lines: [],
    },
    {
        id: 'm1',
        name: '1-month supply',
        price: OFFER.m1.firstOrder,
        perBox: OFFER.m1.firstOrder,
        lines: [],
    },
]

function Stars() {
    return (
        <span className={'hs-stars'} aria-hidden={'true'}>
            {[0, 1, 2, 3, 4].map(i => (
                <svg key={i} viewBox={'0 0 16 16'}><path d={'M8 1.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.7z'} fill={'currentColor'} /></svg>
            ))}
        </span>
    )
}

/* One pill under the rating. It used to fade between the guarantee and the
 * customer count (2026-11-23); since 2026-12-03 it shows only the customer
 * count (Steffen), as the guarantee now sits in the button and the card
 * under it. */
function TrustPill() {
    return (
        <p className={'hs-trust'}>
            <span className={'hs-trust-item'} data-on={true}>
                <span className={'hs-trust-avatars'} aria-hidden={'true'}>
                    <img src={'/images/customers/avatar-01.webp'} alt={''} width={22} height={22} />
                    <img src={'/images/customers/avatar-02.webp'} alt={''} width={22} height={22} />
                    <img src={'/images/customers/avatar-03.webp'} alt={''} width={22} height={22} />
                </span>
                Join 60,000+ happy customers
            </span>
        </p>
    )
}

function HeroSeed() {
    const [selected, setSelected] = useState<Plan['id']>('m3')
    const [studyOpen, setStudyOpen] = useState(false)
    // Study links elsewhere on the page (e.g. the "Clinically proven
    // benefits" panel) open this same drawer.
    useEffect(() => {
        const open = () => setStudyOpen(true)
        window.addEventListener('light:open-study', open)
        return () => window.removeEventListener('light:open-study', open)
    }, [])
    const [bonusFlipped, setBonusFlipped] = useState(false)
    const [busy, setBusy] = useState(false)
    const plan = PLANS.find(p => p.id === selected) ?? PLANS[0]

    async function go() {
        if (busy) return
        setBusy(true)
        try {
            window.location.href = await checkoutUrlFor(selected)
        } catch (error) {
            console.error(error)
            alert('Checkout is unavailable right now. Please try again in a moment.')
            setBusy(false)
        }
    }

    return (
        <section className={'hs section--product css-b0x5q5'} aria-labelledby={'hs-title'}>
          <div className={'css-qeh7q3'}>
            <div className={'css-1yk8gk5'}>
                <div className={'css-0'}>
                    <MediaGallery />
                </div>
            </div>
            <div className={'css-1o6z2gm'}>
            <div className={'hs-col'}>
                {/* Same order as the real hero (Steffen 2026-11-23): what it is,
                    rating, guarantee, description, three benefits, study. */}
                <TrustPill />
                <h2 className={'hs-title'} id={'hs-title'}>GLP-1</h2>
                {/* Row under the headline (Steffen 2026-11-24): category label left,
                    stars right. "Oral GLP-1
                    supplement" frames it as a supplement, not a drug. */}
                <div className={'hs-meta'}>
                    <p className={'hs-eyebrow'}>Oral GLP-1 supplement</p>
                    <button
                        type={'button'}
                        className={'hs-rating'}
                        onClick={() => document.querySelector('.section--product-reviews')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <Stars />
                        {REVIEW_AVERAGE} ({REVIEW_COUNT.toLocaleString('en-US')})
                    </button>
                </div>


                {/* The description line ("The natural oral peptide that's
                    clinically backed to reduce fat without muscle loss.") was
                    folded into the bullets on 2026-12-03 (Steffen). */}
                {/* Light runs down the bullets on scroll (GlowBullets.tsx). */}
                <GlowBullets items={BENEFITS} onStudy={() => setStudyOpen(true)} />


                <div className={'hs-plans'} role={'radiogroup'} aria-label={'Choose your supply'}>
                    {PLANS.map(p => {
                        const on = p.id === selected
                        return (
                            <label key={p.id} className={'hs-plan'} data-on={on}>
                                <input
                                    type={'radio'}
                                    name={'hs-plan'}
                                    value={p.id}
                                    checked={on}
                                    onChange={() => setSelected(p.id)}
                                />
                                {/* Tag sits on the card's top edge, where the
                                    old buy box had "Clinically Recommended". */}
                                {p.tag && <span className={'hs-tag'}>{p.tag}</span>}
                                <span className={'hs-dot'} aria-hidden={'true'} />
                                <span className={'hs-plan-main'}>
                                    <span className={'hs-plan-name'}>
                                        {p.name}
                                    </span>
                                    {p.lines.map(l => <span key={l} className={'hs-plan-line'}>{l}</span>)}
                                </span>
                                {/* One big number: the price per box. The order
                                    total is on the button. The 3-pack strikes the
                                    $125 single-box price. */}
                                <span className={'hs-plan-price'}>
                                    {p.was && <s className={'hs-was'}>${OFFER.boxList}</s>}
                                    <span className={'hs-price'}>${p.perBox}</span>
                                    <span className={'hs-unit'}>/month</span>
                                </span>
                                {/* Every buyer gets the session, so it shows in
                                    whichever card is selected. Restored
                                    2026-11-27 (Steffen): it stays alongside the
                                    bonus card under the guarantee. */}
                                {on && (
                                    <span className={'hs-perk'}>
                                        <svg viewBox={'0 0 16 16'} aria-hidden={'true'}><path d={'M3 8.5l3 3 7-7'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.6'} strokeLinecap={'round'} strokeLinejoin={'round'} /></svg>
                                        <span>Free 1:1 video session with a metabolic health specialist <span className={'hs-perk-value'}>($150 value)</span></span>
                                    </span>
                                )}
                                {/* Second line under the session (Steffen 2026-11-27). */}
                                {on && (
                                    <span className={'hs-perk hs-perk--next'}>
                                        <svg viewBox={'0 0 16 16'} aria-hidden={'true'}><path d={'M3 8.5l3 3 7-7'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.6'} strokeLinecap={'round'} strokeLinejoin={'round'} /></svg>
                                        <span>90-day money-back guarantee</span>
                                    </span>
                                )}
                            </label>
                        )
                    })}
                </div>

                {/* Red-dot batch line, same as the real buy box. */}
                <div className={'hs-urgency'}><UrgencyLine /></div>

                <button type={'button'} className={'hs-cta ob-cta'} onClick={go} disabled={busy} aria-busy={busy}>
                    {/* Guarantee inside the button (2026-12-03, after
                        Metabolae): price on top, guarantee as a small line. */}
                    <span className={'hs-cta-main'}>Add to cart · ${plan.price}</span>
                    <span className={'hs-cta-sub'}>90-day money-back guarantee</span>
                </button>

                <p className={'hs-assure'}>
                    Free shipping <span aria-hidden={'true'}>·</span> Pause or cancel anytime
                </p>

                {/* Guarantee card under the button (2026-12-03, after
                    Metabolae). Wording follows the refund policy: 90 days,
                    first order, full refund. No claim-rate stat: we have none. */}
                <div className={'hs-gcard'}>
                    <svg className={'hs-gcard-seal'} viewBox={'0 0 48 48'} aria-hidden={'true'}>
                        <circle cx={24} cy={24} r={22.5} fill={'none'} stroke={'currentColor'} strokeWidth={1} strokeOpacity={0.3} />
                        <circle cx={24} cy={24} r={18} fill={'currentColor'} />
                        <text x={24} y={26} textAnchor={'middle'} fill={'#fcfcf7'} fontSize={13} fontWeight={700}>90</text>
                        <text x={24} y={33} textAnchor={'middle'} fill={'#fcfcf7'} fontSize={5} fontWeight={700} letterSpacing={'0.12em'}>DAYS</text>
                    </svg>
                    <div>
                        <p className={'hs-gcard-title'}>90-day money-back guarantee</p>
                        <p className={'hs-gcard-text'}>Not for you? Full refund on your first order.</p>
                    </div>
                </div>

                {/* The free session as its own block under the guarantee
                    (Steffen 2026-11-27), so buyers see what the bonus is.  No coach name or face: none is on file yet.
                    Copy keeps it effortless (Steffen 2026-11-27): no training,
                    nothing that reads like homework, only easy tips. */}
                {/* Flip card (Steffen 2026-11-27): the front keeps only the
                    tag, the title and the value, centered on the photo. The
                    "+" spins the card round to a black back that lists what
                    the session includes; "x" spins it back. */}
                <div className={'hs-bonus'} data-flipped={bonusFlipped}>
                    <div className={'hs-bonus-card'}>
                        <div className={'hs-bonus-face hs-bonus-front'} aria-hidden={bonusFlipped}>
                            <span className={'hs-bonus-tag'}>Free bonus<TraceLine radius={11} compact /></span>
                            <p className={'hs-bonus-title'}>1-1 session with a metabolic health specialist</p>
                            <p className={'hs-bonus-value'}><s>$150 value</s><b>Free</b></p>
                        </div>
                        <div className={'hs-bonus-face hs-bonus-back'} aria-hidden={!bonusFlipped}>
                            <p className={'hs-bonus-back-title'}>What you get</p>
                            <ul className={'hs-bonus-list'}>
                                <li>1-1 video session</li>
                                <li>Walkthrough of your habits</li>
                                <li>A plan personalized for you</li>
                            </ul>
                        </div>
                    </div>
                    <button type={'button'} className={'hs-bonus-flip'} onClick={() => setBonusFlipped(f => !f)}
                        aria-expanded={bonusFlipped} aria-label={bonusFlipped ? 'Close details' : 'See what the session includes'}>
                        {/* "?" on the front (Steffen 2026-11-27), "x" on the back. */}
                        {bonusFlipped
                            ? <svg viewBox={'0 0 16 16'} aria-hidden={'true'}><path d={'M4 4l8 8M12 4l-8 8'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.6'} strokeLinecap={'round'} /></svg>
                            : <span className={'hs-bonus-flip-q'} aria-hidden={'true'}>?</span>}
                    </button>
                </div>

                {/* Two smaller bonus boxes under the session card (Steffen
                    2026-12-01): the 12-week tracker (phone mockup showing one
                    weekly question) and the Keep Your Muscle guide (PDF).
                    Both drawn in HTML/CSS, no images. Stack plan:
                    ~/light-ads/offers-playbook/bonus-stack-draft.md */}
                <div className={'hs-extras'}>
                    <div className={'hs-extra'}>
                        <div className={'hs-extra-art hs-extra-art--phone'} aria-hidden={'true'}>
                            <div className={'hs-phone'}>
                                <div className={'hs-phone-screen'}>
                                    <span className={'hs-phone-island'} />
                                    <span className={'hs-phone-week'}>Week 3 of 12</span>
                                    <span className={'hs-phone-q'}>How were your cravings this week?</span>
                                    <span className={'hs-phone-scale'}>
                                        {[1, 2, 3, 4, 5].map(n => <i key={n} data-on={n === 2}>{n}</i>)}
                                    </span>
                                    <span className={'hs-phone-ends'}><span>Low</span><span>High</span></span>
                                    <svg className={'hs-phone-chart'} viewBox={'0 0 100 30'} preserveAspectRatio={'none'}>
                                        <polyline points={'2,6 34,14 66,19 98,24'} fill={'none'} stroke={'currentColor'} strokeWidth={'2'} strokeLinecap={'round'} strokeLinejoin={'round'} vectorEffect={'non-scaling-stroke'} />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <p className={'hs-extra-title'}>12-week tracker</p>
                        <p className={'hs-extra-sub'}>Track your progress</p>
                        <p className={'hs-extra-value'}><s>$39 value</s><b>Free</b></p>
                    </div>
                    <div className={'hs-extra'}>
                        <div className={'hs-extra-art hs-extra-art--guide'} aria-hidden={'true'}>
                            <div className={'hs-guide'}>
                                <span className={'hs-guide-brand'}>LIGHT</span>
                                <span className={'hs-guide-title'}>Keep Your Muscle</span>
                                <span className={'hs-guide-sub'}>Easy protein after 40</span>
                                <span className={'hs-guide-tag'}>PDF guide</span>
                            </div>
                        </div>
                        <p className={'hs-extra-title'}>Keep Your Muscle</p>
                        <p className={'hs-extra-sub'}>Simple protein swaps</p>
                        <p className={'hs-extra-value'}><s>$29 value</s><b>Free</b></p>
                    </div>
                </div>

                {/* The "12-week study" line under the bonuses was removed
                    (Steffen 2026-12-03); the bullet and the benefits panel
                    still open the study. */}

                {/* Renewal line removed (Steffen 2026-11-23). Before the
                    subscription app goes live, the $297 / 12 weeks terms must
                    show at checkout instead. */}
            </div>
            {/* Same accordion as the real hero (benefits, ingredients, how
                to use), under the buy box. */}
            <div className={'css-0 hs-accordion'}>
                <Accordion dataId="0" />
            </div>
            </div>
          </div>

            <ResearchDrawer open={studyOpen} onClose={() => setStudyOpen(false)} />
        </section>
    )
}

export default HeroSeed

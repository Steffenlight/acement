import React, { useState } from 'react'

import Img from './Img.tsx'
import ShippingBenefits from './ShippingBenefits.tsx'
import Accordion from './Accordion.tsx'
import { ConsentLine } from './SubscriptionSelector.tsx'
import { ArrowRight } from './OfferBand.tsx'
import { checkoutUrlFor } from '../../lib/shopifyCart.ts'

import heroImg from '/images/light-hero-v3.webp'
import handImg from '/images/light-hand-v2.webp'
import tabletImg from '/images/light-tablet-wide.webp'
import cellsImg from '/images/study-cells.webp'
import founderImg from '/images/light-portrait.webp'
import { REVIEW_AVERAGE, REVIEW_COUNT } from './reviewStats.ts'
import reviewImg from '/images/review-braids-v2.webp'


/* Top of /light-v2 (2026-11-10): one large frame with a thumbnail row under
 * it, and a buy box with side-by-side plan cards, after the layout of
 * histrips.com's product page. Built on this page's system rather than
 * theirs: square corners, mono caps title, #292923 ink, and the steel
 * gradient from StudyChartTile (#6E97AB to #1F3C4C) wherever their page
 * uses hot pink. Styles in ../stylesheets/hero-v2.css.
 *
 * Frames, plans, prices and checkout are the same as /light's; only the
 * arrangement changes. */


const EXPECT = [
    { day: 'Day 07', text: 'Cravings go quiet' },
    { day: 'Day 30', text: 'Clothes fit looser' },
    { day: 'Day 90', text: 'A new normal' },
]

type Slide = { id: string; thumb: string; alt: string; render: () => React.ReactNode }

const SLIDES: Slide[] = [
    { id: 'hero', thumb: heroImg, alt: 'LIGHT SC-01 bottle', render: () => <HeroFrame /> },
    {
        id: 'hand', thumb: handImg, alt: 'LIGHT SC-01 held at the waist',
        render: () => <PhotoFrame src={handImg} alt={'LIGHT SC-01 held at the waist'} top={['Lose fat.']} bottom={['Not muscle.']} />,
    },
    {
        id: 'tablet', thumb: tabletImg, alt: 'A single LIGHT SC-01 tablet',
        render: () => <PhotoFrame src={tabletImg} alt={'A single LIGHT SC-01 tablet'} top={['The No.1 doctor recommended', 'natural weight loss peptide']} tone={'dark'} badge />,
    },
    {
        id: 'cells', thumb: cellsImg, alt: 'Cells under a microscope',
        render: () => <PhotoFrame src={cellsImg} alt={'Cells under a microscope'} expect={EXPECT} />,
    },
    { id: 'founder', thumb: founderImg, alt: 'Nina Berg, creator of SC-01', render: () => <Img id={'12'} /> },
    { id: 'review', thumb: reviewImg, alt: 'Customer review', render: () => <Img id={'15'} /> },
]

/* The four benefit pillars around the bottle, two a side. Supplement
 * language: what it supports, never what it treats. */
const PILLARS: { label: [string, string]; icon: React.ReactNode; side: 'l' | 'r'; row: 1 | 2 }[] = [
    { label: ['Fewer', 'cravings'], icon: <IconWave />, side: 'l', row: 1 },
    { label: ['Steady', 'energy'], icon: <IconBolt />, side: 'r', row: 1 },
    { label: ['Feel fuller,', 'longer'], icon: <IconFull />, side: 'l', row: 2 },
    { label: ['Everyday', 'well-being'], icon: <IconLeaf />, side: 'r', row: 2 },
]

const PLANS: Record<string, { name: string; sub: string; price: string; was?: string; save?: string; badge?: string }> = {
    m3: { name: '3-month supply', sub: '$297 every 12 weeks', price: '$99', was: '$125', save: 'Save 25%', badge: 'Clinically recommended' },
    m1: { name: '1-month supply', sub: '$125 every 4 weeks', price: '$125' },
}


// Component

function HeroBuyBoxV2() {
    const [active, setActive] = useState(0)
    const [tier, setTier] = useState<'m3' | 'm1'>('m3')
    const plan = PLANS[tier]

    return (
        <section className={'pv2'}>
            <div className={'pv2-grid'}>

                {/* Gallery */}
                <div className={'pv2-gallery'}>
                    <div className={'pv2-stage chakra-aspect-ratio css-1lule79'}>
                        {SLIDES[active].render()}
                    </div>
                    <div className={'pv2-thumbs'} role={'tablist'} aria-label={'Product images'}>
                        {SLIDES.map((s, i) => (
                            <button
                                key={s.id}
                                type={'button'}
                                role={'tab'}
                                aria-selected={i === active}
                                className={'pv2-thumb'}
                                onClick={() => setActive(i)}
                            >
                                <img src={s.thumb} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Buy box */}
                <div className={'pv2-buy'}>
                    <p className={'pv2-rating'}>
                        <span className={'pv2-stars'} aria-hidden={'true'}>
                            {[0, 1, 2, 3, 4].map(i => <IconStar key={i} />)}
                        </span>
                        <span>{`${REVIEW_AVERAGE} · ${REVIEW_COUNT.toLocaleString('en-US')} reviews`}</span>
                    </p>

                    <p className={'pv2-eyebrow'}>LIGHT SC-01</p>
                    <h1 className={'pv2-title'}>GLP-1 oral peptide</h1>

                    <p className={'pv2-price'}>
                        <span className={'pv2-now'}>{plan.price}</span>
                        {plan.was ? <s className={'pv2-was'}>{plan.was}</s> : null}
                        {plan.save ? <span className={'pv2-pill'}>{plan.save}</span> : null}
                        <span className={'pv2-per'}>/ 4 weeks</span>
                    </p>

                    <div className={'pv2-plans'} role={'radiogroup'} aria-label={'Supply'}>
                        {(['m3', 'm1'] as const).map(id => {
                            const p = PLANS[id]
                            const on = tier === id
                            return (
                                <button
                                    key={id}
                                    type={'button'}
                                    role={'radio'}
                                    aria-checked={on}
                                    className={'pv2-plan' + (on ? ' is-on' : '') + (p.badge ? ' has-badge' : '')}
                                    onClick={() => setTier(id)}
                                >
                                    {p.badge ? <span className={'pv2-badge'}>{p.badge}</span> : null}
                                    <span className={'pv2-plan-body'}>
                                        <img className={'pv2-plan-img'} src={heroImg} alt={''} />
                                        <span className={'pv2-plan-text'}>
                                            <span className={'pv2-plan-name'}>{p.name}</span>
                                            <span className={'pv2-plan-sub'}>{p.sub}</span>
                                        </span>
                                        <span className={'pv2-radio'} aria-hidden={'true'}>
                                            {on ? <IconCheck /> : null}
                                        </span>
                                    </span>
                                </button>
                            )
                        })}
                    </div>

                    <p className={'pv2-strip'}>
                        <span className={'pv2-grad-text'}>90-day money-back guarantee</span>
                        <span className={'pv2-strip-sub'}>Skip, pause or cancel anytime.</span>
                    </p>

                    <CheckoutButton tier={tier} />
                    <ConsentLine tier={tier} />
                    <ShippingBenefits />

                    <div className={'pv2-accordion'}>
                        <Accordion dataId="0" />
                    </div>
                </div>
            </div>
        </section>
    )
}


// Subcomponents

function HeroFrame() {
    return (
        <div className={'pv2-hero'}>
            <img src={heroImg} alt={'LIGHT SC-01, 60 tablets'} fetchPriority={'high'} />
            <p className={'pv2-hero-head'}>Your GLP-1 tablets, two a day</p>
            {PILLARS.map(p => (
                <div key={p.label.join(' ')} className={`pv2-pillar pv2-pillar--${p.side} pv2-pillar--r${p.row}`}>
                    <span className={'pv2-pillar-icon'}>{p.icon}</span>
                    <span className={'pv2-pillar-label'}>{p.label[0]}<br />{p.label[1]}</span>
                </div>
            ))}
        </div>
    )
}

/* Same captions as the /light gallery frames (gallery-caption.css). */
function PhotoFrame({ src, alt, top, bottom, expect, tone, badge }: {
    src: string; alt: string; top?: string[]; bottom?: string[];
    expect?: { day: string; text: string }[]; tone?: 'dark'; badge?: boolean;
}) {
    return (
        <>
            <img className={'pv2-photo'} src={src} alt={alt} />
            <div className={['gh', tone === 'dark' ? 'gh--dark' : '', expect ? 'gh--scrim' : ''].join(' ').trim()}>
                <div className={'gh-block'}>
                    {top?.map(l => <span className={'gh-title'} key={l}>{l}</span>)}
                    {expect ? (
                        <div className={'gx'}>
                            <span className={'gx-label'}>What to expect</span>
                            {expect.map(r => (
                                <span className={'gx-row'} key={r.day}>
                                    <span className={'gx-day'}>{r.day}</span>
                                    <span>{r.text}</span>
                                </span>
                            ))}
                        </div>
                    ) : null}
                </div>
                <div className={'gh-block'}>
                    {bottom?.map(l => <span key={l}>{l}</span>)}
                    {badge ? <img className={'gh-badge'} src={'/images/clinicians-choice.webp'} alt={"Clinicians' Choice, FrontrowMD"} width={320} height={104} /> : null}
                </div>
            </div>
        </>
    )
}

function CheckoutButton({ tier }: { tier: string }) {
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
    // ob-cta so the sticky strip (StickyCta) tracks this button as the buy box CTA.
    return (
        <button type={'button'} className={'pv2-cta ob-cta'} onClick={go} disabled={busy} aria-busy={busy}>
            Add to cart
            <ArrowRight />
        </button>
    )
}


// Icons

function IconStar() {
    return <svg viewBox={'0 0 16 16'}><path fill={'currentColor'} d={'M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.5l-4.2 2.3 1-4.6L1.3 6l4.7-.5z'} /></svg>
}

function IconCheck() {
    return <svg viewBox={'0 0 16 16'} fill={'none'}><path d={'M4 8.3l2.6 2.5L12 5.5'} stroke={'currentColor'} strokeWidth={'1.8'} strokeLinecap={'round'} strokeLinejoin={'round'} /></svg>
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

function IconWave() {
    return <svg viewBox={'0 0 24 24'}><path {...stroke} d={'M3 12c1.5-4 3-4 4.5 0s3 4 4.5 0M14.5 12h6.5'} /></svg>
}

function IconBolt() {
    return <svg viewBox={'0 0 24 24'}><path {...stroke} d={'M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z'} /></svg>
}

function IconFull() {
    return <svg viewBox={'0 0 24 24'}><circle {...stroke} cx={12} cy={12} r={8} /><path d={'M4.6 13.5h14.8A8 8 0 0 1 4.6 13.5z'} fill={'currentColor'} /></svg>
}

function IconLeaf() {
    return <svg viewBox={'0 0 24 24'}><path {...stroke} d={'M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7'} /></svg>
}


export default HeroBuyBoxV2

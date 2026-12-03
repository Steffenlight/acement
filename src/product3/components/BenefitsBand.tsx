import React, { useRef, useState } from 'react'
import '../../stylesheets/benefits-band.css'

/* Photo band with the four benefits, straight under the /light hero
 * (2026-11-20). Layout after seed.com's product-page band; the photo, icons
 * and words are ours. Same four benefits and lines as the home page
 * (FactsList): the first two are how it feels, the last two are what changes.
 * The * points to the FDA line in the footer, as on the home page. */

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const ICONS: Record<string, JSX.Element> = {
    // Noise bars that settle: food noise going quiet.
    cravings: (
        <svg viewBox={'0 0 44 44'} aria-hidden={'true'}>
            <path {...stroke} d={'M6 22h4M14 12v20M20 16v12M26 19v6M32 21v2M36 22h2'} />
        </svg>
    ),
    // A bowl filled to the line: enough, sooner.
    fullness: (
        <svg viewBox={'0 0 44 44'} aria-hidden={'true'}>
            <path {...stroke} d={'M6 20h32a16 16 0 0 1-32 0Z'} />
            <path {...stroke} d={'M11 26h22'} />
            <path {...stroke} d={'M17 8c0 3 3 3 3 6M24 8c0 3 3 3 3 6'} />
        </svg>
    ),
    // Two bars: fat comes down, muscle stays level.
    body: (
        <svg viewBox={'0 0 44 44'} aria-hidden={'true'}>
            <rect {...stroke} x={'8'} y={'24'} width={'10'} height={'14'} rx={'2'} />
            <rect {...stroke} x={'26'} y={'10'} width={'10'} height={'28'} rx={'2'} />
            <path {...stroke} d={'M13 8v10M9.5 14.5 13 18l3.5-3.5'} />
        </svg>
    ),
    // A flame: the engine keeps burning.
    metabolic: (
        <svg viewBox={'0 0 44 44'} aria-hidden={'true'}>
            <path {...stroke} d={'M22 5c2 7 10 11 10 21a10 10 0 0 1-20 0c0-5 3-8 5-10 0 4 2 6 4 6 0-6-1-11 1-17Z'} />
        </svg>
    ),
}

const BENEFITS = [
    { icon: 'cravings', name: 'Fewer cravings', line: 'Quiets the food noise between meals.' },
    { icon: 'fullness', name: 'Fuller, faster', line: 'A meal feels like enough sooner.' },
    { icon: 'body', name: 'Better body composition', line: 'Less fat, same muscle. You look leaner, not just skinnier.' },
    { icon: 'metabolic', name: 'Better metabolic health', line: 'Keeping your muscle keeps your body burning energy, even at rest.' },
]

function BenefitsBand() {
    const panel = useRef<HTMLUListElement>(null)
    const [active, setActive] = useState(0)
    // Phone only: which card is in view, for the pager under the swipe row.
    const onScroll = () => {
        const el = panel.current
        if (!el || !el.firstElementChild) return
        const step = (el.firstElementChild as HTMLElement).offsetWidth + 16
        setActive(Math.min(BENEFITS.length - 1, Math.round(el.scrollLeft / step)))
    }
    const goTo = (i: number) => {
        const el = panel.current
        const card = el?.children[i] as HTMLElement | undefined
        if (el && card) el.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' })
    }
    return (
        <section className={'bb'} aria-labelledby={'bb-title'}>
            <div className={'bb-card'}>
                <picture className={'bb-bg'}>
                    <source media={'(max-width: 767px)'} srcSet={'/images/ninety-day-bg-mobile.webp'} />
                    <img src={'/images/benefits-band-wide.webp'} alt={''} loading={'lazy'} />
                </picture>
                <h2 className={'bb-title'} id={'bb-title'}>
                    SC-01<sup>®</sup> is the peptide for your metabolic health.
                </h2>
                <ul className={'bb-panel'} role={'list'} ref={panel} onScroll={onScroll}>
                    {BENEFITS.map(b => (
                        <li className={'bb-item'} key={b.name}>
                            <span className={'bb-icon'}>{ICONS[b.icon]}</span>
                            <h3 className={'bb-name'}>{b.name}</h3>
                            <p className={'bb-line'}>{b.line}*</p>
                        </li>
                    ))}
                </ul>
                <div className={'bb-dots'}>
                    {BENEFITS.map((b, i) => (
                        <button
                            key={b.name}
                            type={'button'}
                            className={'bb-dot'}
                            aria-label={`Show ${b.name}`}
                            aria-current={i === active}
                            onClick={() => goTo(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BenefitsBand

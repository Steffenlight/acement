import React from 'react'
import '../stylesheets/hero-offer.css'


/* Benefits on the gallery's first frame (2026-12-03), after Metabolae's hero
 * (teardown in ~/dtc-funnels-playbook/offer-pages.md), toned down for us.
 *
 * History, same day: a bonus banner, a guarantee seal and a benefits card
 * went up first; Steffen found it spammy and cut the banner too. What stays
 * is four small benefits, two each side of the bottle, kept light so the
 * bottle stays the hero. Drawn in HTML over the real packshot.
 *
 * Wording is the approved pillars in plain words (fat not muscle, cravings,
 * fullness, energy). */

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

type Benefit = { label: [string, string]; icon: React.ReactNode }

const LEFT: Benefit[] = [
    {
        label: ['Lose fat,', 'not muscle'],
        icon: <path d={'M7 6.5v11M17 6.5v11M3.5 9.5v5M20.5 9.5v5M7 12h10'} {...S} />,
    },
    {
        label: ['Fewer', 'cravings'],
        icon: <><circle cx={12} cy={12} r={7.5} {...S} /><circle cx={9.5} cy={10} r={0.9} fill={'currentColor'} /><circle cx={14} cy={9.5} r={0.9} fill={'currentColor'} /><circle cx={12.5} cy={14.5} r={0.9} fill={'currentColor'} /><path d={'M5 19L19 5'} {...S} /></>,
    },
]

const RIGHT: Benefit[] = [
    {
        label: ['Feel full', 'for longer'],
        icon: <><path d={'M4 11h16a8 8 0 0 1-16 0Z'} {...S} /><path d={'M9 7.5c0-1.2 1-1.2 1-2.5M13 7.5c0-1.2 1-1.2 1-2.5'} {...S} /></>,
    },
    {
        label: ['Steady', 'energy'],
        icon: <path d={'M13 3L5 13.5h6L10 21l8-10.5h-6L13 3Z'} {...S} />,
    },
]


function Side({ items, side }: { items: Benefit[]; side: 'l' | 'r' }) {
    return (
        <ul className={`ho-side ho-side--${side}`} role={'list'}>
            {items.map(b => (
                <li key={b.label.join(' ')}>
                    <span className={'ho-icon'}><svg viewBox={'0 0 24 24'} aria-hidden={'true'}>{b.icon}</svg></span>
                    <span className={'ho-label'}>{b.label[0]}<br />{b.label[1]}</span>
                </li>
            ))}
        </ul>
    )
}


function HeroOffer() {
    return (
        <div className={'ho'}>
            <Side items={LEFT} side={'l'} />
            <Side items={RIGHT} side={'r'} />
        </div>
    )
}


export default HeroOffer

import React from 'react'
import type { JSX } from 'react/jsx-runtime'
import { currentSale } from '../lib/offer.ts'
import { useCountdown, formatLeft } from '../lib/useCountdown.ts'


/* The offer bar above the header.
 *
 * The capture left this slot empty — EmptyContainer3 rendered the css-tw4vmx
 * wrapper and nothing inside it. That wrapper carries the stacking context the
 * header relies on, so the bar goes inside it rather than replacing it.
 *
 * Rendered on all three page shells (App, product, science), which is where
 * EmptyContainer3 was already mounted. */

/* 2026-11-03: was "50% off for life", which the buy box never honoured.
 * Now the real 3-month saving plus the coaching bonus every buyer gets
 * (see ~/light-email/COACHING-PROGRAM.md). */
const OFFER = {
    // 2026-11-20: rotating named sale + countdown to its real end (lib/offer.ts).
    text: '1st month free + a free 1-1 session with a metabolic health specialist',
    linkLabel: '',
    href: '#',
}


function SaleText() {
    const sale = currentSale()
    const left = useCountdown(sale.ends)
    return (
        <>
            <strong>{sale.name}:</strong>{' '}
            <span className={"ab-long"}>{OFFER.text}</span>
            <span className={"ab-short"}>1st month free + 1-1 session</span>
            {left !== null && left > 0 ? <span className={"ab-timer"}>{' '}· Ends in {formatLeft(left, true)}</span> : null}
        </>
    )
}

function AnnouncementBar() {
    return (
        <div className={"css-tw4vmx"}>
            <div className={"ab"}>
                <p className={"ab-text"}>
                    <SaleText />
                    {OFFER.linkLabel ? <>{' '}<a className={"ab-link"} href={OFFER.href}>{OFFER.linkLabel}</a></> : null}
                </p>
            </div>
        </div>
    )
}


export default AnnouncementBar

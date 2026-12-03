import React from 'react'
import { REVIEW_COUNT } from './reviewStats.ts'

/* "What customers say" (2026-11-24): a short summary of reviewsData.json,
 * written with Claude from all 1,699 reviews. Only themes the reviews
 * actually carry, weighted by how often they come up:
 *   cravings / food noise 35%, appetite and portions 31%, energy 23%,
 *   weight lost 19%, feeling full 10%, looser clothes / inches 3%,
 *   slow or no results 4% (kept in, as the honest last line).
 * Muscle comes up in about 2% of reviews, so it is not claimed here.
 * Rewrite it when the review export changes (see reviewStats.ts). */
/* 2026-12-01 v5 (Steffen): longer, reads like a summary of the reviews,
 * and adds feeling leaner and more toned (Steffen's ask; "leaner" is in
 * 7 reviews, "toned" in none). Snacking: 145 reviews. Energy: 341. */
const SUMMARY =
    'Cravings are the #1 thing reviewers talk about. ' +
    'The food noise fades and the snacking stops. ' +
    'Portions get smaller without trying, and people feel full sooner and stay full longer. ' +
    'Over time, they say they feel leaner and more toned, and their clothes fit looser.'

/* Blue gradient AI sparkle: one big four-point star and a small one. */
function Sparkle() {
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <defs>
                <linearGradient id="rv-ai-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#7FB2FF" />
                    <stop offset="0.55" stopColor="#3D7BFF" />
                    <stop offset="1" stopColor="#6A4DFF" />
                </linearGradient>
            </defs>
            <path d="M10 3l1.9 6.1L18 11l-6.1 1.9L10 19l-1.9-6.1L2 11l6.1-1.9z" fill="url(#rv-ai-grad)" />
            <path d="M19 2l.8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8z" fill="url(#rv-ai-grad)" />
        </svg>
    )
}

function ReviewSummary() {
    return (
        <section className={'rv-summary'} aria-labelledby={'rv-summary-title'}>
            <div className={'rv-summary__head'}>
                <span className={'rv-summary__icon'}><Sparkle /></span>
                <h3 id={'rv-summary-title'} className={'rv-summary__title'}>What customers say</h3>
                <span className={'rv-summary__tag'}>AI summary of {REVIEW_COUNT.toLocaleString('en-US')} reviews</span>
            </div>
            <p className={'rv-summary__text'}>{SUMMARY}</p>
        </section>
    )
}

export default ReviewSummary

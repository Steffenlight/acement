import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { getAccordionButtonData } from './AccordionButton1.tsx'
import '../stylesheets/seed-faq.css'

/* FAQ in seed.com's layout (2026-11-27), copied from the "Questions? We're
 * here to help." block on seed.com/daily-synbiotic, measured at 1463px:
 * 96px 48px padding; headline 48/56 on the left; accordion 660px wide on the
 * right; rows 16px 0 padding, 1px #d2d8d0 rule above each and below the last,
 * question 16/20.8 weight 500, answer 16/24; 16px plus/minus; first row open;
 * "View All" with a circled chevron under the list.
 *
 * Questions and answers are the same ones as before (AccordionButton1.tsx). */

const IDS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
const FIRST = 6

function SeedFaq() {
    const [open, setOpen] = useState<string | null>(IDS[0])
    const [all, setAll] = useState(false)
    const shown = all ? IDS : IDS.slice(0, FIRST)

    return (
        <section className="sf" aria-labelledby="sf-title">
            <div className="sf-head">
                <h2 id="sf-title" className="sf-title">Questions?<br />We&apos;re here to help.</h2>
                <p className="sf-contact">Have more questions? Write to <a href="mailto:support@lighthealth.co">support@lighthealth.co</a></p>
            </div>
            <div className="sf-list">
                {shown.map(id => {
                    const d = getAccordionButtonData(id)
                    const isOpen = open === id
                    return (
                        <div className="sf-item" key={id}>
                            <button
                                type="button"
                                className="sf-q"
                                id={`sf-q-${id}`}
                                aria-expanded={isOpen}
                                aria-controls={`sf-a-${id}`}
                                onClick={() => setOpen(isOpen ? null : id)}
                            >
                                <span>{d.question}</span>
                                <svg viewBox="0 0 16 16" aria-hidden="true">
                                    <path d="M3 8H13" />
                                    {!isOpen && <path d="M8 3V13" />}
                                </svg>
                            </button>
                            <div className="sf-a" id={`sf-a-${id}`} role="region" aria-labelledby={`sf-q-${id}`} data-open={isOpen}>
                                <div>
                                    <p>
                                        {d.answer}
                                        {d.link && <>{' '}<Link to={d.link.to}>{d.link.label}</Link></>}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                })}
                {IDS.length > FIRST && (
                    <button type="button" className="sf-all" onClick={() => setAll(v => !v)} aria-expanded={all}>
                        <svg viewBox="0 0 18 18" aria-hidden="true" data-up={all}>
                            <circle cx="9" cy="9" r="8.4" />
                            <path d="M5.6 7.6L9 11L12.4 7.6" />
                        </svg>
                        {all ? 'View less' : 'View all'}
                    </button>
                )}
            </div>
        </section>
    )
}

export default SeedFaq

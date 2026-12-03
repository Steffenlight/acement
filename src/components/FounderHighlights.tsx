import React, { useEffect, useRef, useState } from 'react'

import '../stylesheets/founder-highlights.css'

// Founder band, in the style of systemlabs.com's slim trust band: a full-bleed
// motion-blur photo behind one black frame, portrait flush left and text right, at a
// larger scale than their small cards. The portrait stays in colour.
//
// The quote came over from the FounderStory photo band, which is gone from /light.
// It lights up word by word as the section scrolls through the viewport.
//
// UNCONFIRMED: "nine years" is not verified and the employer is unnamed on purpose.
// See FounderStory.tsx for why the pharma line is framed the way it is.

// Curly quote marks are part of the first and last words, so they light up
// with them.
const QUOTE = '“I spent nine years in big pharma developing GLP-1 drugs. They work, but the side effects are real. I wanted to make something that reduces fat without muscle loss, naturally.”'
const WORDS = QUOTE.split(' ')


function FounderHighlights() {
    const quoteRef = useRef<HTMLQuoteElement>(null)
    const [lit, setLit] = useState(0)

    // Words light up as the quote's own top travels from the bottom of the
    // viewport to 55% of it. Measured on the quote, not the section, because on
    // mobile the quote sits a full photo's height below the section top.
    useEffect(() => {
        const onScroll = () => {
            const r = quoteRef.current?.getBoundingClientRect()
            if (!r) return
            const vh = window.innerHeight
            const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.45)))
            setLit(Math.round(p * WORDS.length))
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
        }
    }, [])

    return (
        <section className="founder-highlights founder-highlights--seed">
            <div className="founder-highlights__frame">
                <div className="founder-highlights__media">
                    <img src="/images/highlights/founder-nina-color.jpg" alt="Portrait of Dr. Nina Berg" />
                </div>

                <div className="founder-highlights__caption">
                    <h2 className="founder-highlights__title">From the founder</h2>
                    <blockquote ref={quoteRef} className="founder-highlights__quote">
                        {WORDS.map((w, i) => (
                            <span key={i} className={i < lit ? 'is-lit' : undefined}>{w} </span>
                        ))}
                    </blockquote>
                    <div className="founder-highlights__byline">
                        <div>
                            <h3>Dr. Nina Berg, PhD</h3>
                            <p className="founder-highlights__role">Co-founder, LIGHT</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FounderHighlights

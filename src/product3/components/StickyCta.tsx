import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../stylesheets/sticky-pill.css'


/* Sticky bottom CTA, copied from get.timeline.com/lp/muscle-meta.
 *
 * A fixed, full-width strip with 32px of clear space, and in it one centred
 * pill on paper: the guarantee with the seal-check badge, the shipping and
 * cancellation line in grey, and a small ink button on the right. Timeline's
 * reads "Subscribe & Save" and links to the product section; ours reads
 * "Start today" and scrolls to the buy box.
 *
 * Shown once the buy box's own button has scrolled off the top of the screen,
 * hidden again whenever it is back in view — the strip repeats the CTA, so it
 * should only exist while the real one is out of reach. Enters the way
 * Timeline's does: from 150px below, fading in. Styling in
 * ../stylesheets/sticky-cta.css. */


/* Timeline's seal-check badge, from the SVG symbol their bar references. */
function SealCheck() {
    return (
        <svg viewBox={'0 0 20 20'} aria-hidden={'true'} className={'sc-seal'}>
            <path
                d={'M 7.548 0.298 C 7.774 0.106 8.061 0 8.358 0 C 8.656 0 8.943 0.106 9.169 0.298 L 10.729 1.627 C 10.93 1.798 11.179 1.901 11.442 1.922 L 13.484 2.085 C 13.78 2.108 14.058 2.237 14.269 2.447 C 14.479 2.658 14.607 2.936 14.63 3.232 L 14.793 5.275 C 14.814 5.537 14.917 5.787 15.088 5.987 L 16.418 7.546 C 16.611 7.772 16.717 8.06 16.717 8.357 C 16.717 8.655 16.611 8.942 16.418 9.169 L 15.088 10.729 C 14.917 10.929 14.815 11.178 14.794 11.44 L 14.632 13.482 C 14.608 13.779 14.48 14.057 14.269 14.268 C 14.059 14.478 13.781 14.606 13.484 14.63 L 11.44 14.792 C 11.178 14.813 10.929 14.917 10.729 15.087 L 9.169 16.416 C 8.943 16.609 8.656 16.714 8.358 16.714 C 8.061 16.714 7.774 16.609 7.548 16.416 L 5.988 15.087 C 5.787 14.916 5.538 14.813 5.275 14.792 L 3.233 14.63 C 2.936 14.606 2.658 14.477 2.448 14.267 C 2.238 14.057 2.11 13.779 2.087 13.482 L 1.924 11.44 C 1.903 11.177 1.8 10.928 1.629 10.727 L 0.299 9.17 C 0.106 8.944 0 8.656 0 8.359 C 0 8.061 0.106 7.773 0.299 7.547 L 1.629 5.987 C 1.8 5.787 1.903 5.538 1.924 5.276 L 2.087 3.233 C 2.11 2.937 2.239 2.659 2.449 2.449 C 2.659 2.239 2.937 2.111 3.233 2.087 L 5.277 1.925 C 5.539 1.903 5.788 1.8 5.988 1.628 L 7.548 0.3 Z'}
                fill={'currentColor'}
                transform={'translate(1.641 1.643)'}
            />
            <path
                d={'M 0 1.875 L 1.875 3.75 L 5.625 0'}
                fill={'none'}
                stroke={'var(--timeline-colors-gray-50)'}
                strokeWidth={'1'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
                transform={'translate(7.188 8.125)'}
            />
        </svg>
    )
}


/** Selector for the buy box's primary button — the CTA this strip repeats. */
const BUY_CTA = '.product-page-3 .ob-cta'


/* The home page has no buy box, so it passes the hero's button as `target` and
 * the product page as `href`: "Start today" goes there instead of scrolling. */
function StickyCta({ target = BUY_CTA, href }: { target?: string; href?: string }) {
    const navigate = useNavigate()
    const [shown, setShown] = React.useState(false)

    React.useEffect(() => {
        // A scroll listener rather than an IntersectionObserver: the buy box
        // is not guaranteed to be in the DOM when this effect runs, and an
        // observer attached to nothing never fires. Looking the button up on
        // each frame costs nothing and always sees the current page.
        const update = () => {
            const el = document.querySelector(target)
            // Shown once the button has gone past the top of the screen, not
            // while it is still below the fold on a page that has just loaded.
            // Gone again at the footer, which has its own button and small print
            // the strip would otherwise sit on top of.
            const footer = document.querySelector('.sf-grid')
            const atFooter = !!footer && footer.getBoundingClientRect().top < window.innerHeight
            setShown(!!el && el.getBoundingClientRect().bottom < 0 && !atFooter)
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update)
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
        }
    }, [target])

    const go = () => {
        if (href) {
            navigate(href)
            window.scrollTo(0, 0)
            return
        }
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    /* 2026-11-23: seed.com's floating pill instead of the Timeline strip
     * described at the top. Same show/hide rules and the same action. */
    return (
        <div className={'scs'} data-shown={shown ? 'true' : 'false'} aria-hidden={!shown}>
            <div className={'scs-pill'}>
                <button type={'button'} className={'scs-thumb'} onClick={go} tabIndex={-1} aria-label={'Start today'}>
                    <img src={'/images/light-hero-v3-160.webp'} alt={''} />
                </button>
                <div className={'scs-text'}>
                    <p className={'scs-name'}>LIGHT SC-01<sup style={{ fontSize: '0.6em' }}>®</sup> GLP-1</p>
                    <p className={'scs-sub'}>90-day money-back guarantee</p>
                </div>
                <button type={'button'} className={'scs-button'} onClick={go} tabIndex={shown ? 0 : -1}>
                    Start today
                </button>
            </div>
        </div>
    )
}


export default StickyCta

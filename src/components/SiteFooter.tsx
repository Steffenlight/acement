import React, { useEffect, useRef, useState } from 'react'
import TraceLine from './TraceLine.tsx'

import '../stylesheets/site-footer.css'


// Sections of /light the footer links to. A link from another page lands on
// /light#hash and scrolls here once the page has rendered.
const SECTIONS: Record<string, string> = {
    '#start': '.product-page-3 .ob-cta',
    '#expect': '.rt',
    '#guarantee': '.cs',
    '#results': '.rs',
    '#different': '.cg',
    '#founder': '.hs',
    '#faqs': '.sf',
    '#reviews': '.section--product-reviews',
}

const COLUMNS: { title: string, links: [string, string][] }[] = [
    { title: 'Product', links: [
        ['GLP-1 Oral Peptide', '#start'],
        ['What to Expect', '#expect'],
        ['90-Day Guarantee', '#guarantee'],
    ] },
    { title: 'Why LIGHT', links: [
        ['Results', '#results'],
        ['How LIGHT Is Different', '#different'],
    ] },
    { title: 'Support', links: [
        ['FAQs', '#faqs'],
        ['Customer Reviews', '#reviews'],
    ] },
]

function scrollToSection(hash: string, behavior: ScrollBehavior) {
    document.querySelector(SECTIONS[hash])?.scrollIntoView({ behavior, block: hash === '#start' ? 'center' : 'start' })
}

function SectionLink({ hash, className, children, onNavigate }: { hash: string, className?: string, children: React.ReactNode, onNavigate?: () => void }) {
    return <a
        className={className}
        href={`/light${hash}`}
        onClick={event => {
            onNavigate?.()
            if (window.location.pathname !== '/light') return
            event.preventDefault()
            // Wait two frames when a menu is closing, so its scroll lock is
            // released before the page scrolls.
            if (onNavigate) requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(hash, 'smooth')))
            else scrollToSection(hash, 'smooth')
        }}
    >
        {children}
    </a>
}


// True once the footer is near the viewport, so its clips never compete with
// the top of the page.
function useNear(ref: React.RefObject<HTMLElement | null>) {
    const [near, setNear] = useState(false)

    useEffect(() => {
        if (!ref.current) return
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setNear(true)
        }, { rootMargin: '600px' })
        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [ref])

    return near
}

function FooterVideo() {
    const ref = useRef<HTMLDivElement>(null)
    const near = useNear(ref)

    return <div className={"footer-video"} ref={ref} aria-hidden={"true"}>
        <video
            src={near ? '/videos/footer-bg.mp4' : undefined}
            poster={'/images/footer-bg-poster.jpg'}
            autoPlay
            muted
            loop
            playsInline
        />
    </div>
}

// The spinning bottle in the left rail. Same clip as the home page's HomeSpin.
function FooterBottle() {
    const ref = useRef<HTMLDivElement>(null)
    const near = useNear(ref)

    return <div className={"sf-bottle"} ref={ref} aria-hidden={"true"}>
        <video
            src={near ? '/videos/light-glow-spin.mp4' : undefined}
            poster={'/images/light-glow-spin-poster.webp'}
            autoPlay
            muted
            loop
            playsInline
        />
    </div>
}


// Headline that resolves out of random characters, left to right, the first
// time it scrolls into view. Lines are laid out at full width from the start,
// so nothing shifts while it runs.
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&'
const SCRAMBLE_MS = 1100

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function ScrambleHeadline({ lines }: { lines: string[] }) {
    const ref = useRef<HTMLHeadingElement>(null)
    const [shown, setShown] = useState(lines)

    useEffect(() => {
        const el = ref.current
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        let frame = 0
        const scramble = (line: string, progress: number) => {
            const settled = Math.floor(progress * line.length)
            return [...line].map((c, i) =>
                i < settled || c === ' ' ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
            ).join('')
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return
            observer.disconnect()
            const start = performance.now()
            const tick = (now: number) => {
                const progress = Math.min(1, (now - start) / SCRAMBLE_MS)
                setShown(lines.map(line => scramble(line, progress)))
                if (progress < 1) frame = requestAnimationFrame(tick)
            }
            frame = requestAnimationFrame(tick)
        }, { threshold: 0.6 })
        observer.observe(el)
        return () => {
            observer.disconnect()
            cancelAnimationFrame(frame)
        }
    }, [lines])

    return <h2 className={"sf-headline"} ref={ref} aria-label={lines.join(' ')}>
        {shown.map((line, i) => <span aria-hidden={"true"} key={i}>{line}</span>)}
    </h2>
}

const HEADLINE = ['Ready for the new you?', 'Try LIGHT SC-01® today']


// Component
/* Content follows the System Labs footer, rewritten for LIGHT. `references`
 * adds a page's study small print under the disclosures: /light passes its own. */
function SiteFooter({ references }: { references?: React.ReactNode } = {}) {
    useEffect(() => {
        const { pathname, hash } = window.location
        if (pathname !== '/light' || !SECTIONS[hash]) return
        const timer = window.setTimeout(() => scrollToSection(hash, 'auto'), 300)
        return () => window.clearTimeout(timer)
    }, [])

    return <footer className={"footer css-1oia3mk"}>
    	<div className={"css-oah547"}>
    		<div className={"css-7qblmy"}>
    			<FooterVideo />

    			<div className={"sf-intro"}>
    				{/* Seed-style pass (2026-11-24): a calm headline, no scramble. Swap
    				    back to <ScrambleHeadline lines={HEADLINE} /> to restore it. */}
    				<h2 className={"sf-headline"}>{HEADLINE.map((line, i) => <span key={i}>{line}</span>)}</h2>
    				<SectionLink hash={"#start"} className={"sf-cta"}>
    					{/* Same travelling streak of light as the home hero CTA. */}
    					<TraceLine />
    					<span>Get started</span>
    					<svg viewBox={"0 0 10 12"} aria-hidden={"true"}><path d={"M9.75 5.63 0 11.26V0Z"} fill={"currentColor"} /></svg>
    				</SectionLink>
    			</div>

    			<div className={"sf-grid"}>
    				<aside className={"sf-rail sf-rail--left"}>
    					<FooterBottle />
    					<div className={"sf-copyright"}>© 2026 NAMSA MEDTECH LLC · 5830 East 2nd Street, Ste 7000, Casper, WY 82609</div>
    				</aside>

    				<div className={"sf-center"}>
    					<div className={"sf-panel"}>
    						<div className={"sf-nav"}>
    							<div className={"sf-columns"}>
    								{COLUMNS.map(column => <div className={"sf-column"} key={column.title}>
    									<div className={"sf-label"}>{column.title}</div>
    									{column.links.map(([label, hash]) => <SectionLink hash={hash} key={hash}>{label}</SectionLink>)}
    								</div>)}
    							</div>
    							<div className={"sf-legal-links"}>
    								<a href={"/contact"}>Contact</a>
    								<a href={'/policy'}>Policy</a>
    							</div>
    						</div>
    						<form className={"sf-subscribe"} onSubmit={event => event.preventDefault()}>
    							<div className={"sf-dither"} aria-hidden={"true"} />
    							<label className={"sf-label"} htmlFor={"footer-email"}>Subscribe for LIGHT updates</label>
    							<input id={"footer-email"} type={"email"} name={"email"} autoComplete={"email"} placeholder={"Enter your email address"} required />
    							<button type={"submit"}>
    								<span>Submit</span>
    								<svg viewBox={"0 0 10 12"} aria-hidden={"true"}><path d={"M9.75 5.63 0 11.26V0Z"} fill={"currentColor"} /></svg>
    							</button>
    						</form>
    					</div>

    					<div className={"sf-disclosures"}>
    						<p>Coaching is general wellness support from the LIGHT team. It is not medical advice and does not replace care from your doctor. Talk to your doctor before starting any new supplement, especially if you are pregnant, nursing, taking medication, or have a medical condition.</p>
    						<p>* IMPORTANT FDA DISCLOSURE: These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary.</p>
    					</div>

    					{references && <div className={"sf-references"}>{references}</div>}
    				</div>

    				<aside className={"sf-rail sf-rail--right"}>
    					<span className={"sf-status"} aria-hidden={"true"} />
    					<p className={"sf-available"}>Nature-powered SC-01® peptide<br /><strong>Two tablets</strong> a day</p>
    				</aside>
    			</div>
    		</div>
    	</div>
    </footer>
}


export { SectionLink }
export default SiteFooter

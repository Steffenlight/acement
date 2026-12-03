import React from 'react'
import { createPortal } from 'react-dom'

import { STUDY, type Study } from './studyData.ts'
import '../../stylesheets/study-system.css'


/* Clinical study drawer, opened from under the verified results.
 *
 * Structure copied from timeline.com's Mitopure study drawer, read off their
 * live product page: a white scrim, a paper panel, a table of contents rail,
 * then one trial told in three sections. Introduction carries the eyebrow,
 * the title, the one-line result, the three design badges and the
 * "published in" card. Methods is two paragraphs and three stat tiles.
 * Results is a paragraph and a two-bar chart with the headline figure over
 * the product bar.
 *
 * This replaced the per-ingredient list (eight ingredients, fifty-five
 * papers). That list is still in researchData.ts should it be wanted again;
 * a formula with one active and one trial reads better as one study.
 */
 


const SECTIONS = [
    { id: 'rd-introduction', name: 'Introduction' },
    { id: 'rd-methods', name: 'Methods' },
    { id: 'rd-results', name: 'Results' },
]


function CloseIcon() {
    return (
        <svg viewBox={'0 0 20 20'} fill={'none'} aria-hidden={'true'}>
            <path d={'M5 5l10 10M15 5L5 15'} stroke={'currentColor'} strokeWidth={'1.3'} strokeLinecap={'round'} />
        </svg>
    )
}

/* The three design badges. Icons are Timeline's own, copied from the SVG in
 * their study drawer: a 1px non-scaling stroke, with the secondary shapes
 * at 40% opacity (three of the four dots, the second capsule). */
const DESIGN: Record<Study['design'][number], { label: string; icon: React.ReactNode }> = {
    randomized: {
        label: 'Randomized',
        icon: (
            <svg viewBox={'0 0 20 20'} fill={'none'} strokeWidth={'1'} aria-hidden={'true'}>
                <rect x={'7.5'} y={'1.875'} width={'5'} height={'5'} rx={'2.5'} stroke={'currentColor'} opacity={'0.4'} vectorEffect={'non-scaling-stroke'} />
                <rect x={'7.5'} y={'13.125'} width={'5'} height={'5'} rx={'2.5'} stroke={'currentColor'} opacity={'0.4'} vectorEffect={'non-scaling-stroke'} />
                <rect x={'1.875'} y={'7.5'} width={'5'} height={'5'} rx={'2.5'} stroke={'currentColor'} vectorEffect={'non-scaling-stroke'} />
                <rect x={'13.125'} y={'7.5'} width={'5'} height={'5'} rx={'2.5'} stroke={'currentColor'} opacity={'0.4'} vectorEffect={'non-scaling-stroke'} />
            </svg>
        ),
    },
    'placebo-controlled': {
        label: 'Placebo-controlled',
        icon: (
            <svg viewBox={'0 0 20 20'} fill={'none'} strokeWidth={'1'} aria-hidden={'true'}>
                <rect x={'2.375'} y={'3.625'} width={'5.875'} height={'13.375'} rx={'2.9375'} stroke={'currentColor'} vectorEffect={'non-scaling-stroke'} />
                <rect x={'1.875'} y={'10'} width={'6.875'} height={'0.625'} fill={'currentColor'} />
                <rect x={'11.75'} y={'3.625'} width={'5.875'} height={'13.375'} rx={'2.9375'} stroke={'currentColor'} opacity={'0.4'} vectorEffect={'non-scaling-stroke'} />
                <rect x={'12.0312'} y={'10.1562'} width={'5.3125'} height={'0.3125'} fill={'currentColor'} opacity={'0.4'} />
            </svg>
        ),
    },
    'double-blind': {
        label: 'Double-blind',
        icon: (
            <svg viewBox={'0 0 20 20'} fill={'none'} strokeWidth={'1'} aria-hidden={'true'}>
                <path d={'M3.75 3.125L16.25 16.875'} stroke={'currentColor'} strokeLinecap={'round'} strokeLinejoin={'round'} vectorEffect={'non-scaling-stroke'} />
                <path d={'M12.1022 12.3122C11.4889 12.8696 10.6793 13.1606 9.85149 13.1211C9.02367 13.0817 8.24542 12.715 7.68794 12.1018C7.13046 11.4885 6.8394 10.679 6.87878 9.85114C6.91816 9.02332 7.28476 8.24504 7.89795 7.6875'} stroke={'currentColor'} strokeLinecap={'round'} strokeLinejoin={'round'} vectorEffect={'non-scaling-stroke'} />
                <path d={'M5.78082 5.35889C2.59572 6.97182 1.25 10 1.25 10C1.25 10 3.75 15.6244 10 15.6244C11.4644 15.6361 12.9105 15.2988 14.2186 14.6405'} stroke={'currentColor'} strokeLinecap={'round'} strokeLinejoin={'round'} vectorEffect={'non-scaling-stroke'} />
                <path d={'M16.2977 13.211C18.001 11.6855 18.7501 10.0001 18.7501 10.0001C18.7501 10.0001 16.2501 4.37452 10.0001 4.37452C9.45876 4.37364 8.91831 4.41765 8.38428 4.5061'} stroke={'currentColor'} strokeLinecap={'round'} strokeLinejoin={'round'} vectorEffect={'non-scaling-stroke'} />
                <path d={'M10.5881 6.93018C11.2523 7.05772 11.8573 7.39717 12.3122 7.89763C12.7672 8.39808 13.0476 9.03255 13.1114 9.70586'} stroke={'currentColor'} strokeLinecap={'round'} strokeLinejoin={'round'} vectorEffect={'non-scaling-stroke'} />
            </svg>
        ),
    },
}

/* Timeline's "peer reviewed" paper, copied from their study drawer and kept
 * as a static file: 12KB of path data with a drop-shadow filter and three
 * clip paths, which reads better as an asset than as JSX. The viewBox in the
 * file is widened to take in the two faint seals behind the document, which
 * Timeline gets from overflow: visible on an inline SVG instead. */
function PaperIcon() {
    return <img src={'/icons/peer-reviewed.svg'} alt={''} width={100} height={100} decoding={'async'} />
}

function LinkIcon() {
    return (
        <svg viewBox={'0 0 16 16'} fill={'none'} aria-hidden={'true'}>
            <path d={'M6.5 9.5l3-3M7 4.5l1-1a2.5 2.5 0 013.5 3.5l-1 1M9 11.5l-1 1A2.5 2.5 0 014.5 9l1-1'} stroke={'currentColor'} strokeWidth={'1.3'} strokeLinecap={'round'} />
        </svg>
    )
}


/* The results chart. Two bars against a ticked axis, the headline figure
 * bracketed over the product bar, legend under the baseline. Drawn as SVG so
 * it scales with the panel and the numbers stay in the data file. */
function ResultsChart({ chart }: { chart: Study['results']['chart'] }) {
    const W = 520
    const H = 300
    const pad = { top: 64, right: 52, bottom: 40, left: 44 }
    const plotW = W - pad.left - pad.right
    const plotH = H - pad.top - pad.bottom
    const max = Math.max(...chart.ticks, ...chart.bars.map(b => b.value))
    const y = (v: number) => pad.top + plotH - (v / max) * plotH
    const barW = Math.min(96, plotW / (chart.bars.length * 2))
    const slot = plotW / chart.bars.length
    const x = (i: number) => pad.left + slot * i + slot / 2 - barW / 2
    const accentIndex = Math.max(0, chart.bars.findIndex(b => b.accent))
    const accent = chart.bars[accentIndex]
    const ax = x(accentIndex) + barW / 2

    return (
        <figure className={'rd-chart'}>
            <svg viewBox={`0 0 ${W} ${H}`} role={'img'} aria-label={`${chart.axis}: ${chart.bars.map(b => `${b.label} ${b.value}${chart.unit}`).join(', ')}`}>
                {/* Gridlines and tick labels */}
                {chart.ticks.map(t => (
                    <g key={t}>
                        <line x1={pad.left} x2={W - pad.right} y1={y(t)} y2={y(t)} className={'rd-chart__grid'} />
                        <text x={W - pad.right + 8} y={y(t)} dy={'0.35em'} className={'rd-chart__tick'}>{t}{chart.unit}</text>
                    </g>
                ))}
                {/* Baseline */}
                <line x1={pad.left} x2={W - pad.right} y1={y(0)} y2={y(0)} className={'rd-chart__base'} />
                {/* Bars */}
                {chart.bars.map((b, i) => (
                    <rect
                        key={b.label}
                        x={x(i)}
                        y={y(b.value)}
                        width={barW}
                        height={y(0) - y(b.value)}
                        className={'rd-chart__bar'}
                        data-accent={b.accent ? 'true' : undefined}
                    />
                ))}
                {/* Headline figure, bracketed over the product bar */}
                {accent && (
                    <g>
                        <path
                            d={`M${ax - barW / 2} ${y(accent.value) - 12} v-6 h${barW} v6`}
                            className={'rd-chart__brace'}
                        />
                        <text x={ax} y={y(accent.value) - 26} textAnchor={'middle'} className={'rd-chart__headline'}>
                            {chart.headline}
                        </text>
                    </g>
                )}
                {/* Axis label */}
                <text
                    transform={`translate(${pad.left - 22} ${pad.top + plotH / 2}) rotate(-90)`}
                    textAnchor={'middle'}
                    className={'rd-chart__axis'}
                >
                    {chart.axis}
                </text>
            </svg>
            <figcaption className={'rd-chart__legend'}>
                {chart.bars.map(b => (
                    <span key={b.label} className={'rd-chart__key'} data-accent={b.accent ? 'true' : undefined}>
                        <i aria-hidden={'true'} />
                        {b.label}
                    </span>
                ))}
            </figcaption>
        </figure>
    )
}


function ResearchDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
    const panelRef = React.useRef<HTMLDivElement | null>(null)
    const closeRef = React.useRef<HTMLButtonElement | null>(null)
    const [active, setActive] = React.useState<string>(SECTIONS[0].id)

    // Escape closes, and the page behind must not scroll while the panel is
    // open — on iOS especially, a scrollable body under a fixed panel is the
    // difference between a drawer and a broken page.
    React.useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
        document.addEventListener('keydown', onKey)
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeRef.current?.focus()
        return () => {
            document.removeEventListener('keydown', onKey)
            document.body.style.overflow = prev
        }
    }, [open, onClose])

    // Highlights the table of contents entry for whatever is on screen.
    React.useEffect(() => {
        if (!open) return
        const root = panelRef.current
        if (!root) return
        const observer = new IntersectionObserver(
            entries => {
                const visible = entries
                    .filter(e => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
                if (visible) setActive(visible.target.id)
            },
            { root, rootMargin: '-10% 0px -70% 0px', threshold: 0 }
        )
        root.querySelectorAll('[data-rd-section]').forEach(el => observer.observe(el))
        return () => observer.disconnect()
    }, [open])

    const goTo = (id: string) => {
        const el = panelRef.current?.querySelector(`#${CSS.escape(id)}`)
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const study = STUDY

    // Rendered at the page root, not where it is opened. Opened from the buy
    // column, it sat inside that column's sticky stacking context, so the
    // header and its scrolling announcement bar painted over the panel and
    // hid the close button. The page root keeps the .product-page-3 scoping
    // the stylesheet needs.
    const [host, setHost] = React.useState<Element | null>(null)
    React.useEffect(() => {
        setHost(document.querySelector('.product-page-3') ?? document.body)
    }, [])
    if (!host) return null

    return createPortal(
        <div className={'rd'} data-open={open ? 'true' : 'false'} aria-hidden={!open}>
            <button className={'rd-scrim'} tabIndex={-1} aria-label={'Close'} onClick={onClose} />

            <div
                className={'rd-panel'}
                role={'dialog'}
                aria-modal={'true'}
                aria-labelledby={'rd-title'}
                ref={panelRef}
            >
                <button className={'rd-close'} onClick={onClose} aria-label={'Close'} ref={closeRef}>
                    <CloseIcon />
                </button>

                <div className={'rd-inner'}>
                    <nav className={'rd-toc'} aria-label={'Study sections'}>
                        <p className={'rd-toc__label'}>Table of contents</p>
                        <ul>
                            {SECTIONS.map(s => (
                                <li key={s.id}>
                                    <button
                                        type={'button'}
                                        className={'rd-toc__link'}
                                        aria-current={active === s.id ? 'true' : undefined}
                                        onClick={() => goTo(s.id)}
                                    >
                                        {s.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className={'rd-body'}>
                        {/* Introduction ------------------------------------------- */}
                        <section className={'rd-intro'} id={SECTIONS[0].id} data-rd-section={'true'}>
                            <p className={'rd-eyebrow'}>
                                <b>Clinical trial</b> on {study.topic}
                            </p>
                            <h2 className={'rd-title'} id={'rd-title'}>{study.title}</h2>
                            <p className={'rd-standfirst'}>{study.standfirst}</p>

                            <ul className={'rd-design'} aria-label={'Study design'}>
                                {study.design.map(d => (
                                    <li key={d} className={'rd-design__item'}>
                                        {DESIGN[d].icon}
                                        {DESIGN[d].label}
                                    </li>
                                ))}
                            </ul>

                            <div className={'rd-published'}>
                                <div className={'rd-published__icon'}><PaperIcon /></div>
                                <div>
                                    <p className={'rd-published__label'}>
                                        {study.published.status}
                                        {study.published.logo ? (
                                            <img src={study.published.logo} alt={study.published.journal} className={'rd-published__logo'} />
                                        ) : study.published.url ? (
                                            <a href={study.published.url} target={'_blank'} rel={'noopener noreferrer'} className={'rd-published__journal'}>
                                                <LinkIcon />{study.published.journal}
                                            </a>
                                        ) : (
                                            <span className={'rd-published__journal'}>
                                                <LinkIcon />{study.published.journal}
                                            </span>
                                        )}
                                    </p>
                                    <p className={'rd-published__blurb'}>{study.published.blurb}</p>
                                </div>
                            </div>
                        </section>

                        {/* Methods ------------------------------------------------ */}
                        <section className={'rd-section'} id={SECTIONS[1].id} data-rd-section={'true'}>
                            <h3 className={'rd-heading'}>Methods</h3>
                            {study.methods.paragraphs.map(p => (
                                <p className={'rd-prose'} key={p}>{p}</p>
                            ))}
                            <dl className={'rd-stats'}>
                                {study.methods.stats.map(s => (
                                    <div className={'rd-stat'} key={s.label}>
                                        <dt>{s.label}</dt>
                                        <dd>{s.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        {/* Results ------------------------------------------------ */}
                        <section className={'rd-section'} id={SECTIONS[2].id} data-rd-section={'true'}>
                            <h3 className={'rd-heading'}>Results</h3>
                            {study.results.paragraphs.map(p => (
                                <p className={'rd-prose'} key={p}>{p}</p>
                            ))}
                            <ResultsChart chart={study.results.chart} />
                        </section>

                        <p className={'rd-foot'}>
                            These statements have not been evaluated by the Food and Drug
                            Administration. This product is not intended to diagnose, treat, cure
                            or prevent any disease.
                        </p>
                    </div>
                </div>
            </div>
        </div>,
        host
    )
}


export default ResearchDrawer

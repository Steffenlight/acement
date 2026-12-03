import React, { useEffect, useMemo, useRef, useState } from 'react'
import ReviewSummary from './ReviewSummary.tsx'
import { REVIEW_AVERAGE, REVIEW_COUNT, REVIEW_COUNTS, REVIEW_RECOMMEND_PCT } from './reviewStats.ts'
import '../../stylesheets/seed-reviews.css'

/* Review section in Seed's layout (seed.com/daily-synbiotic, 2026-11-24):
 * centred title, the score and the star bars side by side, then search,
 * "Popular topics" chips and sort, then full-width rows (reviewer left,
 * stars and text right). Our ink instead of Seed's green; amber stars.
 *
 * Every review is still shown and reachable, low ratings included (FTC
 * review rule): topics and search only narrow the list, and the default
 * sort is "Most recent", the file's own order, not highest rating first. */

type ReviewRow = [string, number, string, string]

const PAGE_SIZE = 6
const CLAMP_AT = 320

// Topics picked from what the reviews talk about most (see ReviewSummary.tsx).
const TOPICS: Array<{ label: string; re: RegExp }> = [
    { label: 'cravings', re: /crav|snack|sweet tooth|urge/i },
    { label: 'appetite', re: /appetite|hunger|hungry|portion|eat less|eating less/i },
    { label: 'energy', re: /energ/i },
    { label: 'weight', re: /weight|lbs|pounds|lost \d/i },
    { label: 'food noise', re: /food noise/i },
    { label: 'feeling full', re: /\bfull\b|fuller|satisf/i },
    { label: 'side effects', re: /side effect|stomach|nause|bloat/i },
    { label: 'results', re: /result/i },
]

type Sort = 'recent' | 'high' | 'low'

function Star({ on = true, size = 18 }: { on?: boolean; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className={on ? 'sr-star' : 'sr-star sr-star--off'}>
            <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="currentColor" />
        </svg>
    )
}

function Stars({ rating, size }: { rating: number; size?: number }) {
    return (
        <span className="sr-stars" role="img" aria-label={`${rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map(n => <Star key={n} on={n <= Math.round(rating)} size={size} />)}
        </span>
    )
}

function Check() {
    return (
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="8" fill="#292923" />
            <path d="M4.5 8.2l2.2 2.2 4.8-4.8" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function Thumb({ down = false }: { down?: boolean }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={down ? { transform: 'scaleY(-1)' } : undefined}>
            <path d="M7 11v9H4v-9h3zm2 9h8.3a2 2 0 0 0 2-1.6l1.2-6A2 2 0 0 0 18.5 10H14l.7-3.6A2 2 0 0 0 12.8 4L9 11v9z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
    )
}

function Helpful() {
    const [vote, setVote] = useState<0 | 1 | -1>(0)
    return (
        <div className="sr-helpful">
            <span>Was this review helpful?</span>
            <button type="button" aria-pressed={vote === 1} onClick={() => setVote(vote === 1 ? 0 : 1)}><Thumb /> {vote === 1 ? 1 : 0}</button>
            <button type="button" aria-pressed={vote === -1} onClick={() => setVote(vote === -1 ? 0 : -1)}><Thumb down /> {vote === -1 ? 1 : 0}</button>
        </div>
    )
}

function ReviewRowView({ r }: { r: ReviewRow }) {
    const [name, rating, title, body] = r
    const [open, setOpen] = useState(false)
    const long = body.length > CLAMP_AT
    const text = long && !open ? body.slice(0, body.lastIndexOf(' ', CLAMP_AT)) + '…' : body
    return (
        <article className="sr-row">
            <div className="sr-who">
                <span className="sr-name">{name}</span>
                <span className="sr-verified"><Check /> Verified buyer</span>
            </div>
            <div className="sr-body">
                <Stars rating={rating} size={20} />
                {title && <h3 className="sr-title">{title}</h3>}
                <p className="sr-text">
                    {text}
                    {long && <button type="button" className="sr-more" onClick={() => setOpen(!open)}>{open ? 'Read less' : 'Read more'}</button>}
                </p>
                <Helpful />
            </div>
        </article>
    )
}

function Pagination({ page, pageCount, onPage }: { page: number; pageCount: number; onPage: (p: number) => void }) {
    const pages: (number | '…')[] = []
    const add = (p: number) => { if (!pages.includes(p)) pages.push(p) }
    add(1)
    if (page - 1 > 2) pages.push('…')
    for (let p = Math.max(2, page - 1); p <= Math.min(pageCount - 1, page + 1); p++) add(p)
    if (page + 1 < pageCount - 1) pages.push('…')
    if (pageCount > 1) add(pageCount)
    return (
        <nav className="sr-pages" aria-label="Review pages">
            <button type="button" disabled={page === 1} onClick={() => onPage(page - 1)} aria-label="Previous page">‹</button>
            {pages.map((p, i) => p === '…'
                ? <span key={`e${i}`} className="sr-ellipsis">…</span>
                : <button type="button" key={p} aria-current={p === page ? 'page' : undefined} onClick={() => onPage(p)}>{p}</button>)}
            <button type="button" disabled={page === pageCount} onClick={() => onPage(page + 1)} aria-label="Next page">›</button>
        </nav>
    )
}

function SeedReviews() {
    const [rows, setRows] = useState<ReviewRow[] | null>(null)
    const [rating, setRating] = useState<number | null>(null)
    const [topic, setTopic] = useState<string | null>(null)
    const [query, setQuery] = useState('')
    const [sort, setSort] = useState<Sort>('recent')
    const [page, setPage] = useState(1)
    const [allTopics, setAllTopics] = useState(false)
    const listRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let alive = true
        import('./reviewsData.json').then(m => { if (alive) setRows((m.default as unknown) as ReviewRow[]) })
        return () => { alive = false }
    }, [])
    useEffect(() => { setPage(1) }, [rating, topic, query, sort])

    const filtered = useMemo(() => {
        const t = TOPICS.find(x => x.label === topic)
        const q = query.trim().toLowerCase()
        let out = (rows ?? []).filter(r =>
            (rating === null || r[1] === rating) &&
            (!t || t.re.test(r[2] + ' ' + r[3])) &&
            (!q || (r[0] + ' ' + r[2] + ' ' + r[3]).toLowerCase().includes(q)))
        if (sort === 'high') out = [...out].sort((a, b) => b[1] - a[1])
        if (sort === 'low') out = [...out].sort((a, b) => a[1] - b[1])
        return out
    }, [rows, rating, topic, query, sort])

    const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    const goTo = (p: number) => {
        setPage(Math.min(pageCount, Math.max(1, p)))
        listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    const maxCount = Math.max(...Object.values(REVIEW_COUNTS))
    const narrowed = rating !== null || topic !== null || query.trim() !== ''
    const topics = allTopics ? TOPICS : TOPICS.slice(0, 6)

    return (
        <section className="sr" aria-labelledby="sr-title">
            <h2 id="sr-title" className="sr-heading">Customer Reviews</h2>

            <div className="sr-score">
                <div className="sr-avg">
                    <span className="sr-avg__num">{REVIEW_AVERAGE}</span>
                    <span className="sr-avg__meta">
                        <Stars rating={Number(REVIEW_AVERAGE)} size={24} />
                        <span>Based on {REVIEW_COUNT.toLocaleString('en-US')} reviews</span>
                    </span>
                </div>
                <div className="sr-divider" aria-hidden="true" />
                <ul className="sr-bars" aria-label="Filter by rating">
                    {[5, 4, 3, 2, 1].map(n => {
                        const c = REVIEW_COUNTS[n] ?? 0
                        return (
                            <li key={n}>
                                <button type="button" aria-pressed={rating === n} onClick={() => setRating(rating === n ? null : n)}>
                                    <span className="sr-bars__n">{n}</span>
                                    <Star size={15} />
                                    <span className="sr-bars__track"><span style={{ width: `${(c / maxCount) * 100}%` }} /></span>
                                    <span className="sr-bars__count">{c.toLocaleString('en-US')}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
            <p className="sr-recommend">{REVIEW_RECOMMEND_PCT}% would recommend LIGHT</p>

            <div className="sr-summary-wrap"><ReviewSummary /></div>

            <div className="sr-tools" ref={listRef}>
                <label className="sr-search">
                    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    <input type="search" placeholder="Search reviews" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search reviews" />
                </label>
                <p className="sr-topics__label">Popular topics</p>
                <div className="sr-topics-row">
                    <div className={allTopics ? "sr-topics" : "sr-topics sr-topics--short"}>
                        {topics.map(t => (
                            <button type="button" key={t.label} aria-pressed={topic === t.label} onClick={() => setTopic(topic === t.label ? null : t.label)}>{t.label}</button>
                        ))}
                        {!allTopics && <button type="button" className="sr-topics__more" onClick={() => setAllTopics(true)}>Show more</button>}
                    </div>
                    <label className="sr-sort">
                        Sort by:
                        <select value={sort} onChange={e => setSort(e.target.value as Sort)}>
                            <option value="recent">Most recent</option>
                            <option value="high">Highest rating</option>
                            <option value="low">Lowest rating</option>
                        </select>
                    </label>
                </div>
            </div>

            {narrowed && (
                <p className="sr-status">
                    Showing {filtered.length.toLocaleString('en-US')} of {REVIEW_COUNT.toLocaleString('en-US')} reviews
                    <button type="button" onClick={() => { setRating(null); setTopic(null); setQuery('') }}>Clear filters</button>
                </p>
            )}

            <div className="sr-list">
                {rows === null
                    ? <p className="sr-status">Loading reviews…</p>
                    : shown.length === 0
                        ? <p className="sr-status">No reviews match that yet.</p>
                        : shown.map((r, i) => <ReviewRowView key={`${page}-${i}-${r[0]}`} r={r} />)}
            </div>

            {pageCount > 1 && <Pagination page={page} pageCount={pageCount} onPage={goTo} />}

            <p className="sr-write"><a href="mailto:support@lighthealth.co?subject=My%20LIGHT%20review">Write a review</a></p>
        </section>
    )
}

export default SeedReviews

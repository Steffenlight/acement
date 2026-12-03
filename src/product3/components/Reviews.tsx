import React, { useEffect, useMemo, useRef, useState } from 'react'
import ReviewSummary from './ReviewSummary.tsx'
import type { JSX } from 'react/jsx-runtime'

import Citation from './Citation.tsx'
import VerifiedBuyer from './VerifiedBuyer.tsx'
import VoteButtons from './VoteButtons.tsx'
import PaginationButton from './PaginationButton.tsx'
import PaginationButton1 from './PaginationButton1.tsx'


// Real LIGHT sample-buyer reviews (1-12 months of use), loaded from
// reviewsData.json as [name, rating, title, body]. The file is ~350 KB, so it
// is imported lazily and stays out of the first-paint bundle. Every review is
// shown, low ratings included: hiding them would break the FTC review rule.
type ReviewRow = [string, number, string, string]

const PAGE_SIZE = 5
const CLAMP_AT = 420

// Component

        function Reviews({ ratingFilter = null, onClearFilter }: { ratingFilter?: number | null; onClearFilter?: () => void }) {
            const [rows, setRows] = useState<ReviewRow[] | null>(null)
            const [page, setPage] = useState(1)
            const topRef = useRef<HTMLDivElement>(null)

            useEffect(() => {
                let alive = true
                import('./reviewsData.json').then(m => {
                    if (alive) setRows((m.default as unknown) as ReviewRow[])
                })
                return () => { alive = false }
            }, [])

            useEffect(() => { setPage(1) }, [ratingFilter])

            const filtered = useMemo(
                () => (rows ?? []).filter(r => ratingFilter === null || r[1] === ratingFilter),
                [rows, ratingFilter]
            )
            const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
            const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

            const goTo = (p: number) => {
                setPage(Math.min(pageCount, Math.max(1, p)))
                topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }

            return (
                <div className={"css-1ngfd27"} ref={topRef} style={{ scrollMarginTop: 140 }}>
                    {ratingFilter === null && <ReviewSummary />}
                    <div className={"css-m5bhta"}>
                        <div className={"css-zfmrxr"} style={{ alignItems: "center", gap: 12 }}>
                            <p className={"chakra-text css-fhd0dq"}>
                                {ratingFilter === null
                                    ? `Showing all ${filtered.length.toLocaleString('en-US')} reviews`
                                    : `Showing ${filtered.length.toLocaleString('en-US')} ${ratingFilter}-star reviews`}
                            </p>
                            {ratingFilter !== null ? (
                                <button type={"button"} className={"chakra-button css-mqitr"} onClick={onClearFilter}>
                                    All ratings
                                </button>
                            ) : null}
                        </div>
                    </div>
                    <div role={"separator"} className={"css-o5vfml"}></div>
                    {rows === null ? (
                        <p className={"chakra-text css-fhd0dq"} style={{ padding: "24px 0" }}>Loading reviews…</p>
                    ) : shown.map((r, i) => (
                        <ReviewEntry
                            key={`${page}-${i}-${r[0]}`}
                            rating={r[1]}
                            name={r[0]}
                            title={r[2]}
                            body={r[3]}
                            verified
                        />
                    ))}
                    {pageCount > 1 ? (
                        <div className={"css-1xg20uj"}>
                            <Pagination page={page} pageCount={pageCount} onPage={goTo} />
                        </div>
                    ) : null}
                </div>
            )
        }


// Subcomponents

        function Stars({ rating }: { rating: number }) {
            return (
                <div className={"chakra-stack css-erspa2"} role={"img"} aria-label={`${rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map(n => (
                        <svg key={n} viewBox={"0 0 16 16"} focusable={"false"} className={"chakra-icon css-nyt2fo"} xmlns={"http://www.w3.org/2000/svg"}>
                            <path
                                fillRule={"evenodd"}
                                clipRule={"evenodd"}
                                fill={"currentColor"}
                                fillOpacity={n <= rating ? 1 : 0.2}
                                d={"M8 1L6.32 6.48454H1L5.34 9.65979L3.66 15L8 11.6804L12.34 15L10.66 9.65979L15 6.48454H9.68L8 1Z"}
                            ></path>
                        </svg>
                    ))}
                </div>
            )
        }

        function Pagination({ page, pageCount, onPage }: { page: number; pageCount: number; onPage: (p: number) => void }) {
            // 1 … p-1 p p+1 … last
            const pages: (number | '…')[] = []
            const add = (p: number) => { if (!pages.includes(p)) pages.push(p) }
            add(1)
            if (page - 1 > 2) pages.push('…')
            for (let p = Math.max(2, page - 1); p <= Math.min(pageCount - 1, page + 1); p++) add(p)
            if (page + 1 < pageCount - 1) pages.push('…')
            add(pageCount)

            return (
                <nav className={"css-1hffqsu"} aria-label={"Review pages"}>
                    <span onClick={() => onPage(page - 1)} aria-disabled={page === 1} style={{ opacity: page === 1 ? 0.3 : 1 }}>
                        <PaginationButton1 variant="previous" />
                    </span>
                    <div className={"css-70qvj9"}>
                        {pages.map((p, i) => p === '…' ? (
                            <p key={`e${i}`} className={"chakra-text css-2hoiag"}>...</p>
                        ) : (
                            <span key={p} onClick={() => onPage(p)}>
                                <PaginationButton page={p} isActive={p === page} />
                            </span>
                        ))}
                    </div>
                    <span onClick={() => onPage(page + 1)} aria-disabled={page === pageCount} style={{ opacity: page === pageCount ? 0.3 : 1 }}>
                        <PaginationButton1 variant="next" />
                    </span>
                </nav>
            )
        }

        function ReviewEntry({
            rating,
            name,
            title,
            body,
            verified = false
        }: {
            rating: number;
            name: string;
            title: string;
            body: string;
            verified?: boolean;
        }) {
            const [open, setOpen] = useState(false)
            const long = body.length > CLAMP_AT
            const text = long && !open ? body.slice(0, body.lastIndexOf(' ', CLAMP_AT)) + '…' : body
            return (
                <div className={"css-1p7euut"}>
                    <blockquote className={"css-10l912s"}>
                        <div className={"chakra-stack css-fci8ch"}>
                            <Stars rating={rating} />
                            <div className={"css-0"}>
                                <Citation name={name} />
                                {verified ? <VerifiedBuyer /> : null}
                            </div>
                        </div>
                    </blockquote>
                    <div className={"css-idi58q"}>
                        <div className={"css-1p9egwz"}>
                            <h3 className={"chakra-text css-1y0fk7o"}>
                                {title}
                            </h3>
                        </div>
                        <div className={"chakra-stack css-hsai4u"}>
                            <div className={"css-0"}>
                                <p className={"chakra-text css-n68aj4"} style={{ whiteSpace: "pre-line" }}>
                                    {text}
                                </p>
                                {long ? (
                                    <button className={"chakra-link css-r2h2m0"} onClick={() => setOpen(!open)}>
                                        <span className={"chakra-text css-zc2aid"}>
                                            <span className={"css-whh5e5"}>
                                                {open ? 'Show less' : 'Show more'}
                                            </span>
                                        </span>
                                    </button>
                                ) : null}
                            </div>
                            <div className={"chakra-stack css-1oq6nde"}>
                                <p className={"chakra-text css-fhd0dq"}>
                                    Was this helpful?
                                </p>
                                <VoteButtons />
                            </div>
                        </div>
                    </div>
                    <div role={"separator"} className={"css-1lat03a"}></div>
                </div>
            )
        }


export default Reviews

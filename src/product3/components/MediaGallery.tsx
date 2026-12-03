import React, { useEffect, useRef } from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'
import InitialMarqueeChild from './InitialMarqueeChild.tsx'
import MarqueeChild from './MarqueeChild.tsx'
import UnmuteButton from './UnmuteButton.tsx'
import ImageButton from './ImageButton.tsx'


/* The first ninety days, short enough for a tile. Phrases are concrete on
 * purpose (the full section further down can afford "The noise goes quiet");
 * day 90 stays soft so "fat off, muscle stays" is said once, on frame two. */
// Same three lines as the LIGHT difference timeline (ResultsTimeline STEPS),
// so the gallery and the section say the same thing (2026-11-23).
const EXPECT = [
    { day: 'Day 7', text: 'The noise goes quiet' },
    { day: 'Day 30', text: 'Other people notice' },
    { day: 'Day 90', text: 'Lose fat, not muscle' },
]


// Component

        function MediaGallery() {
            const scrollerRef = useAutoAdvance()
            return (
                <>
                <div className={"css-on2xdd gallery-grid"} ref={scrollerRef}>
                    <div className={"css-d0ukde"}>
                        <div className={"css-1t0mzr4 gallery-marquee--desktop"}>
                            <GalleryMarquee />
                        </div>
                        <div className={"chakra-aspect-ratio css-1lule79"}>
                            <div className={"css-1yaumx6"}>
                                <div className={"css-h4pti5"}>
                                    <Img id="11" />
                                </div>
                            </div>
                            {/* Overlay off (2026-12-03): Steffen tried a bonus banner, a
                                seal and four benefits here and cut them all. Kept in
                                HeroOffer.tsx in case it comes back. */}
                        </div>
                    </div>
                    <GalleryImageItem imgId="light-hand" top={["Lose fat."]} bottom={["Not muscle."]} pill={"Lose fat, not muscle."} />
                    {/* The brand film (women taking the tablet, new bottle), cut
                        to the slot's 4:5 with a per-shot crop so each subject
                        stays in frame. Replaced the capture's Softgels footage
                        on 2026-10-29. Landscape master: light-brand-trust-v2.mp4. */}
                    {/* Third frame (2026-11-02): the tablet still, dark type on
                        white. Replaced the brand film (light-brand-portrait.mp4),
                        which is still in public/videos. */}
                    {/* 2026-11-03: the tablet photo extended on all sides
                        (light-tablet-wide.webp) so the tablet sits smaller and
                        lower, with the product name and one line in the space
                        above. Replaced the SC-01 pills. Structure after Steffen's
                        mockup: the two-line descriptor on top (the "LIGHT SC-01"
                        name line was dropped), and the FrontrowMD Clinicians'
                        Choice badge bottom-centre. */}
                    <GalleryImageItem imgId="light-tablet" top={["The No.1 doctor recommended", "natural weight loss peptide"]} badge tone="dark" alignToRows pill={"The No.1 doctor recommended natural weight loss peptide"} />
                    {/* Fourth frame: the cells animation (white-dot overlay
                        removed, rotated to portrait, cropped to the slot's 4:5).
                        Captioned, because the footage on its own says "biology"
                        and nothing about what the product is or how it is made.
                        The caption describes the peptide, not the frame: this is
                        the capture's cell animation, not our yeast strain, so
                        nothing here claims to show one. */}
                    {/* 2026-11-02: the cells video gave way to the microscopy
                        still (study-cells.webp), with two outlined pills
                        top-left. gallery-cells.mp4 stays in public/videos. */}
                    {/* 2026-11-03: the first-90-days rows, top of the frame in white over
                        the same top scrim the pills had, so the cells stay clear. */}
                    <GalleryImageItem imgId="cells-dish" expect={EXPECT} />
                    {/* Fifth frame: the customer portrait, moved down one slot.
                        Replaces the capture's source-less placeholder video. */}
                    <GalleryImageItem imgId="12" />
                    {/* The clinical study chart (Img id 13, StudyChartTile) is
                        out of the gallery for now (2026-11-03). Kept on purpose:
                        uncomment to bring it back.
                    <GalleryImageItem imgId="13" /> */}
                    {/* The study stats frame (Img id 14, "14 lbs lost in 12
                        weeks") was dropped on 2026-11-03: its photo moved to
                        the SC-01 pills frame above. */}
                    <GalleryImageItem imgId="15" />
                    {/* The capture's supplement-facts label (Img id 16) was the
                        last frame. Dropped: it was Timeline's label, not ours. */}
                </div>
                <div className={"gallery-marquee--mobile"}>
                    <GalleryMarquee />
                </div>
                </>
            )
        }


// Hooks

        /* Phones only: the gallery is a swipe carousel there (mobile-gallery.css),
         * and it advances one slide every 4 seconds so a visitor landing on the
         * page sees more than the first image. Stops for good the moment the
         * visitor touches it, pauses while the gallery is off screen or the tab
         * is hidden, and loops back to the first slide after the last. Off for
         * reduced motion. */
        function useAutoAdvance(delay = 4000) {
            const ref = useRef<HTMLDivElement>(null)
            useEffect(() => {
                const el = ref.current
                if (!el) return
                if (!window.matchMedia('(max-width: 959px)').matches) return
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

                let stopped = false
                let visible = true
                const stop = () => { stopped = true }
                el.addEventListener('touchstart', stop, { passive: true })
                el.addEventListener('pointerdown', stop)
                el.addEventListener('wheel', stop, { passive: true })

                const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.3 })
                io.observe(el)

                const timer = window.setInterval(() => {
                    if (stopped || !visible || document.hidden) return
                    const slides = Array.from(el.children) as HTMLElement[]
                    if (slides.length < 2) return
                    // Positions from layout rects: the slides' offsetParent is not
                    // the scroller, so offsetLeft would be measured from elsewhere.
                    // Measured against the first slide's resting position, since
                    // the scroller has side padding and slide 1 never sits at 0.
                    const rest = slides[0].getBoundingClientRect().left + el.scrollLeft
                    const next = slides.find(s => s.getBoundingClientRect().left > rest + 4)
                    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
                    const target = !next || atEnd ? 0 : el.scrollLeft + next.getBoundingClientRect().left - rest
                    el.scrollTo({ left: target, behavior: 'smooth' })
                }, delay)

                return () => {
                    window.clearInterval(timer)
                    io.disconnect()
                    el.removeEventListener('touchstart', stop)
                    el.removeEventListener('pointerdown', stop)
                    el.removeEventListener('wheel', stop)
                }
            }, [delay])
            return ref
        }


// Subcomponents

        function GalleryMarquee() {
            return (
                <div
                    className={"rfm-marquee-container css-1r9wea"}
                    style={{
                        "--pause-on-hover": "running",
                        "--pause-on-click": "running",
                        "--width": "100%",
                        "--transform": "none",
                    }}
                >
                    <div
                        className={"rfm-marquee"}
                        style={{
                            "--play": "running",
                            "--direction": "normal",
                            "--duration": "60s",
                            "--delay": "0s",
                            "--iteration-count": "infinite",
                            "--min-width": "auto",
                        }}
                    >
                        <InitialMarqueeChild />
                        <MarqueeChild />
                    </div>
                    <div
                        className={"rfm-marquee"}
                        style={{
                            "--play": "running",
                            "--direction": "normal",
                            "--duration": "60s",
                            "--delay": "0s",
                            "--iteration-count": "infinite",
                            "--min-width": "auto",
                        }}
                    >
                        <MarqueeChild />
                        <MarqueeChild />
                    </div>
                </div>
            )
        }

        /* Text layers over a photo frame, on one shared grid (gallery-caption.css):
         * `top` lines and the `expect` rows start 10cqw from the top,
         * `bottom` lines end 10cqw from the bottom, everything centred, at
         * the gallery's two sizes. `pills` sit where a top line would. */
        function GalleryImageItem({ imgId, top, name, badge, alignToRows, sub, bottom, expect, tone, pills, pill }: {
            imgId: string;
            top?: React.ReactNode[];
            /* First top line is a product name: heavier, with air under it. */
            name?: boolean;
            /* FrontrowMD Clinicians' Choice badge, bottom-centre. */
            badge?: boolean;
            /* Start the top lines level with the first what-to-expect row
               on the frame beside it (that frame has a small label above). */
            alignToRows?: boolean;
            sub?: string;
            bottom?: string[];
            expect?: { day: string; text: string }[];
            tone?: "dark";
            pills?: React.ReactNode[];
            /* Phone-only caption (2026-11-23): the whole line in one centred
               pill, in place of the corner lines. Hidden on desktop by
               stylesheets/hero-seed.css. */
            pill?: string;
        }) {
            const hasText = top || bottom || expect || badge
            return (
                <div className={"css-d0ukde"}>
                    <div className={"chakra-aspect-ratio css-1lule79"}>
                        <ImageButton imgId={imgId} />
                        {hasText ? (
                            <div className={[ "gh", tone === "dark" ? "gh--dark" : "", expect ? "gh--scrim" : "", alignToRows ? "gh--rows" : "" ].join(" ").trim()}>
                                {pill ? <span className={"gh-pill"}>{pill}</span> : null}
                                <div className={"gh-block"}>
                                    {top?.map((l, i) => <span className={i === 0 && name ? "gh-title gh-title--name" : "gh-title"} key={i}>{l}</span>)}
                                    {sub ? <span className={"gh-sub"}>{sub}</span> : null}
                                    {expect ? (
                                        <div className={"gx"}>
                                            <span className={"gx-label"}>What to expect</span>
                                            {expect.map(r => (
                                                <span className={"gx-row"} key={r.day}>
                                                    <span className={"gx-day"}>{r.day}</span>
                                                    <span>{r.text}</span>
                                                </span>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                                <div className={"gh-block"}>
                                    {bottom?.map(l => <span key={l}>{l}</span>)}
                                    {badge ? <img className={"gh-badge"} src={"/images/clinicians-choice.webp"} alt={"Clinicians' Choice, FrontrowMD"} width={320} height={104} /> : null}
                                </div>
                            </div>
                        ) : null}
                        {pills ? (
                            <div className={tone === "dark" ? "gp gp--dark" : "gp"}>
                                <div className={"gp-inner"}>
                                    {pills.map((p, i) => <span className={"gp-pill"} key={i}>{p}</span>)}
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            )
        }

        function GalleryVideoItem({
            poster,
            title,
            src,
            caption,
        }: {
            poster: string;
            title: string;
            src?: string;
            caption?: { name: React.ReactNode; sub: string };
        }) {
            const ref = useRef<HTMLVideoElement>(null)

            // Same playback handling as VideoThumbnail: React does not reliably
            // reflect `muted` onto the DOM property, and a single play() at
            // mount is refused on mobile while the video is below the fold (and
            // on iOS before any interaction). Retry on viewport entry, first
            // touch, and tab visibility change.
            useEffect(() => {
                const video = ref.current
                if (!video || !src) return
                video.muted = true
                const tryPlay = () => {
                    if (video.paused) video.play().catch(() => {})
                }
                tryPlay()
                const io = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) tryPlay()
                    })
                }, { threshold: 0.1 })
                io.observe(video)
                const onVisible = () => tryPlay()
                window.addEventListener('touchstart', onVisible, { passive: true })
                document.addEventListener('visibilitychange', onVisible)
                return () => {
                    io.disconnect()
                    window.removeEventListener('touchstart', onVisible)
                    document.removeEventListener('visibilitychange', onVisible)
                }
            }, [src])

            return (
                <div className={"css-d0ukde"}>
                    <div className={"chakra-aspect-ratio css-1lule79"}>
                        <div className={"css-qk35ck"}>
                            {/* The capture wrote loop={""} / playsInline={""} - falsy in
                                React, so the attributes were never set, and iOS refuses
                                inline autoplay without playsinline. */}
                            <video
                                ref={ref}
                                loop
                                muted
                                playsInline
                                poster={poster}
                                title={title}
                                className={"css-l2jfft"}
                                autoPlay
                            >
                                {src ? <source src={src} type={"video/mp4"} /> : null}
                            </video>
                            {caption ? (
                                <div className={"gc"}>
                                    <span className={"gc-name"}>{caption.name}</span>
                                    <span className={"gc-sub"}>{caption.sub}</span>
                                </div>
                            ) : null}
                            <UnmuteButton />
                        </div>
                    </div>
                </div>
            )
        }
    

export default MediaGallery

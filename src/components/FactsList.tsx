import React, { useState } from 'react'

import ResearchDrawer from '../product3/components/ResearchDrawer.tsx'

/* The four benefits around the tablet on the home page: the four pillars from the
 * LIGHT brief. The study numbers these replaced now live in the bottle section
 * above (HomeSpin). The button under the stage opens the same study drawer.
 *
 * They are structure/function claims, so each carries the dagger that points to
 * the FDA line in SiteFooter. Keep both if the wording changes.
 */
const BENEFITS: { title: string; body: string }[] = [
    { title: 'Fewer cravings', body: 'Quiets the food noise between meals.' },
    { title: 'Fuller, faster', body: 'A meal feels like enough sooner.' },
    /* 3 and 4 (2026-11-20): the first two are how it feels, these two are
     * what changes. 3 is what you see (the mirror), 4 is what happens inside
     * (the burn). Keep them apart so they don't repeat each other. */
    { title: 'Better body composition', body: 'Less fat, same muscle. You look leaner, not just skinnier.' },
    { title: 'Better metabolic health', body: 'Keeping your muscle keeps your body burning energy, even at rest.' }
]


// Component

        function FactsList() {
            const [studyOpen, setStudyOpen] = useState(false)

            return (
                <>
                <div className={"fs-stage"}>
                    <ul role={"list"} className={"css-tevdxy"}>
                        {BENEFITS.map((b, i) => (
                            <FactItem
                                key={b.title}
                                className={`fact-${i + 1} css-1pdl5pd`}
                                value={`${b.title}*`}
                                label={<p className={"chakra-text css-18ogj9d"}>{b.body}</p>}
                            />
                        ))}
                    </ul>
                    <img className={"fs-tablet"} src={"/images/light-tablet-fade.webp"} alt={"A white LIGHT tablet resting on a white plate"} width={1200} height={1200} />
                </div>
                {/* Outside the stage: the tablet centres on the stage's height. */}
                <div className={"fs-study"}>
                    <button
                        type={"button"}
                        className={"fs-study-button"}
                        onClick={() => setStudyOpen(true)}
                        aria-haspopup={"dialog"}
                        aria-expanded={studyOpen}
                    >
                        See study
                    </button>
                </div>
                <ResearchDrawer open={studyOpen} onClose={() => setStudyOpen(false)} />
                </>
            )
        }
    

// Subcomponents

        function FactItem({
            className,
            value,
            label
        }: {
            className: string;
            value: string;
            label: React.ReactNode;
        }) {
            return (
                <li className={className}>
                    <h2 className={"chakra-text css-1x2urt9"}>
                        {value}
                    </h2>
                    <div role={"separator"} className={"css-xhr5qh"}>
                        <span className={"fs-leader"} aria-hidden={"true"} />
                    </div>
                    {label}
                </li>
            )
        }
    

export default FactsList

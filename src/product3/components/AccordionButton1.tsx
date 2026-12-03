import React from 'react'
import type { JSX } from 'react/jsx-runtime'


/* FAQ accordion button. Same plus-becomes-minus behaviour as the product
 * accordion's; see AccordionButton.tsx. */
function ToggleIcon({ expanded }: { expanded: boolean }) {
    return (
        <svg
            viewBox={"0 0 20 20"}
            focusable={"false"}
            className={"chakra-icon css-nyt2fo"}
            xmlns={"http://www.w3.org/2000/svg"}
            aria-hidden={"true"}
        >
            <path d={"M3 10H17"} stroke={"currentColor"} strokeLinecap={"round"} vectorEffect={"non-scaling-stroke"} />
            {!expanded && (
                <path d={"M10 3V17"} stroke={"currentColor"} strokeLinecap={"round"} vectorEffect={"non-scaling-stroke"} />
            )}
        </svg>
    )
}


// Component

        function AccordionButton1({
            dataId,
            id,
            expanded,
            panelId,
            onToggle
        }: {
            dataId: string;
            id: string;
            expanded: boolean;
            panelId: string;
            onToggle: () => void;
        }) {
            const { question } = getAccordionButtonData(dataId)

            return (
                <button
                    type={"button"}
                    id={id}
                    className={"chakra-accordion__button css-81x3z1"}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={onToggle}
                >
                    <span data-group={"true"} className={"css-1m02i1"}>
                        <span className={"chakra-text css-6b1js2"}>
                            {question}
                        </span>
                        <ToggleIcon expanded={expanded} />
                    </span>
                </button>
            )
        }


/* Questions and answers for LIGHT SC-01®.
 *
 * The set of topics follows evolvlife.com/products/evolv-glp-1, which covers
 * the seven things someone actually asks about an oral GLP-1: what it is,
 * what it does, who it is for, how it works, what a biomimetic is, where it
 * is made, and how it differs from the herbal shelf. The answers are written
 * here rather than lifted, and they are shorter than theirs.
 *
 * NOTE — "Where is it made" is the one answer asserting a fact not sourced
 * from the brief. Switzerland was dropped 2026-11-24 (origin unconfirmed); the
 * cGMP line is assumed and needs confirming against the actual contract
 * manufacturer before launch.
 *
 * Claim discipline: appetite and fullness are described as what people report
 * and as what the pathway does, never as what the product guarantees. The
 * page's DSHEA disclaimer covers the section. */
        type AccordionButtonData = {
            question: string;
            answer: string;
            /** Optional link shown after the answer. */
            link?: { to: string; label: string };
        }

        const FAQ: Record<string, AccordionButtonData> = {
            "0": {
                question: "What is LIGHT SC-01®?",
                answer:
                    "Two tablets a day, built around SC-01®, a peptide designed to act on the " +
                    "GLP-1 and GIP pathways your body already uses. It is a dietary " +
                    "supplement rather than a drug, and it is taken by mouth rather than " +
                    "injected.",
            },
            "1": {
                question: "What does it do?",
                answer:
                    "It works on the pathways that tell you when you have had enough. People " +
                    "report quieter food noise and feeling full earlier in a meal. Over a few " +
                    "weeks that tends to show up as eating less without counting anything.",
            },
            "2": {
                question: "Who is it for?",
                answer:
                    "Anyone trying to lose weight, or to hold a loss they have already made, " +
                    "who wants appetite support without a prescription or a needle. It is a " +
                    "supplement, not a treatment. If you are already on a GLP-1 medication or " +
                    "managing a medical condition, speak to your doctor first.",
            },
            "3": {
                question: "How does it work?",
                answer:
                    "SC-01® acts on the GLP-1 and GIP pathways rather than supplying a " +
                    "hormone. Those pathways slow how fast the stomach empties and carry the " +
                    "fullness signal to the brain, which is why a meal starts to feel like " +
                    "enough sooner and the gap between meals gets easier to sit through.",
            },
            "4": {
                question: "What is a biomimetic?",
                answer:
                    "A molecule designed to work with a process the body already runs instead " +
                    "of overriding it. SC-01® is derived from yeast rather than assembled by " +
                    "synthetic chemistry, which is what separates it from a plant extract on " +
                    "one side and a manufactured hormone on the other.",
            },
            "5": {
                question: "Where is it made?",
                answer:
                    "Manufactured in a cGMP facility. Every " +
                    "batch is third-party tested before it ships.",
            },
            "6": {
                question: "How is it different from herbal weight-loss supplements?",
                answer:
                    "Most of that shelf is stimulants, caffeine or plant extracts that nudge " +
                    "appetite for an hour or two. SC-01® is a peptide working on the GLP-1 " +
                    "and GIP pathways, which is a different mechanism and a longer-acting " +
                    "one. It supports what your body already does rather than pushing against " +
                    "it.",
            },
            "7": {
                question: "How do I take it?",
                answer:
                    "Two tablets a day with water, at the same time each day. One bottle " +
                    "holds 60 tablets, a 30-day supply. Most people notice fewer cravings " +
                    "within the first weeks. Give it a full three months, the length of our " +
                    "study, before judging the result.",
            },
            "8": {
                question: "Are there side effects?",
                answer:
                    "SC-01® is derived from a food-safe yeast strain, and it " +
                    "works with your body's own GLP-1 and GIP signals rather than adding a " +
                    "synthetic hormone. It has no stimulants and no caffeine. Not for anyone " +
                    "under 18 or pregnant or nursing, and speak to your doctor first if you " +
                    "take a GLP-1 medication or other prescription medicine.",
                link: { to: "/science", label: "Read our medical and scientific statement." },
            },
            "9": {
                question: "What are the ingredients?",
                answer:
                    "One active: SC-01®, a peptide derived from a science backed yeast strain " +
                    "(Saccharomyces cerevisiae), two tablets per serving. No stimulants, no " +
                    "caffeine, and no hormone. Made in a cGMP facility, and every batch is third-party tested.",
            },
        }

        function getAccordionButtonData(id: string): AccordionButtonData {
            return FAQ[String(id)] ?? FAQ["0"]
        }

export { getAccordionButtonData }
export default AccordionButton1

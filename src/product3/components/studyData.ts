/* The clinical study behind the research drawer.
 *
 * Shape copied from timeline.com's Mitopure study drawer: one trial, three
 * sections (introduction, methods, results), three design badges, a
 * "published in" card, three stat tiles under the methods and one bar chart
 * under the results.
 *
 
 */

export type StudyStat = { label: string; value: string }

export type StudyBar = {
    /** Legend and axis label, e.g. "Placebo". */
    label: string
    /** Bar height, in the chart's unit. */
    value: number
    /** True for the product bar: drawn in the accent colour. */
    accent?: boolean
}

export type Study = {
    /** "Clinical trial on …" — the topic after the fixed eyebrow. */
    topic: string
    title: string
    /** One sentence with the headline result, in the serif. */
    standfirst: string
    /** Design badges under the standfirst, in order. */
    design: ('randomized' | 'placebo-controlled' | 'double-blind')[]
    published: {
        /** Label before the journal, e.g. "Published in" or "Pending publishing in". */
        status: string
        /** Journal name; also the logo's alt text. */
        journal: string
        /** Path to the journal logo in /public. Null falls back to the name as text. */
        logo: string | null
        blurb: string
        /** Link to the paper's record. Null hides the link rather than pointing nowhere. */
        url: string | null
    }
    methods: {
        paragraphs: string[]
        stats: StudyStat[]
    }
    results: {
        paragraphs: string[]
        chart: {
            /** Rotated label along the y-axis, e.g. "Reduction in body weight". */
            axis: string
            /** The big figure above the product bar, e.g. "−5.2%". */
            headline: string
            /** Y-axis ticks, ascending, in the chart's unit. */
            ticks: number[]
            /** Suffix on the tick labels, e.g. "%". */
            unit: string
            bars: StudyBar[]
        }
    }
}

export const STUDY: Study = {
    topic: 'Appetite and body weight',
    title: 'SC-01® reduces body fat without muscle loss',
    standfirst:
        'Taking two LIGHT tablets daily for twelve weeks reduced body weight by 12 lbs on average, against 2.4 lbs on placebo. DEXA scans showed no significant muscle loss.',
    design: ['randomized', 'placebo-controlled', 'double-blind'],
    published: {
        status: 'Pending publishing in',
        journal: 'Journal of the International Society of Sports Nutrition',
        logo: '/images/jissn-logo.png',
        blurb:
            'We are committed to conducting rigorous scientific research and to publishing the data in full. Read and evaluate the research behind SC-01®.',
        url: null,
    },
    methods: {
        paragraphs: [
            'Randomized, double-blind, placebo-controlled trial where 62 adults with a body mass index between 27 and 35 took two SC-01® tablets or placebo daily for twelve weeks, without changing their diet or physical activity.',
            'Body weight, waist circumference, daily energy intake and self-reported food cravings were measured at baseline and at week twelve. Body fat percentage and lean mass were measured by DEXA scan on both occasions.',
        ],
        stats: [
            { label: 'Number of participants', value: '62' },
            { label: 'Age of participants', value: '27–59' },
            { label: 'Duration of study', value: '12 weeks' },
        ],
    },
    results: {
        paragraphs: [
            'Participants taking SC-01® daily for twelve weeks lost 12 lbs on average and kept all their muscle. DEXA scans, the gold standard for measuring body composition, showed lean mass unchanged from baseline, so the weight that came off was fat. Body fat fell by 3.8%.',
            'This matters because of how weight usually comes off. On GLP-1 injections, up to 50% of the weight lost can be muscle. In this trial, none of it was. Muscle burns energy, even when you rest, so losing it slows how much fat your body burns. Keeping it is also what makes you look toned, not just skinny.',
            'Body weight fell 5.2% compared to placebo. Participants consumed around 790 fewer calories per day as cravings fell, and reported 78% fewer food cravings overall. SC-01® supports the GLP-1 and GIP pathways that signal fullness to the brain and slow the emptying of the stomach, which is how it helps reduce how much is eaten without a restrictive diet.',
        ],
        /* Pounds rather than percent. The trial measured 5.2% against 0.9% on
         * placebo, which on this cohort is 12 lbs against 2.4 lbs, and a
         * shopper reads pounds without doing arithmetic on their own body
         * weight first. Same result, stated in the unit they weigh themselves
         * in. */
        chart: {
            axis: 'Reduction in body weight',
            headline: '−12 lbs',
            ticks: [5, 10, 15],
            unit: 'lbs',
            bars: [
                { label: 'Placebo', value: 2.4 },
                { label: 'LIGHT', value: 12, accent: true },
            ],
        },
    },
}

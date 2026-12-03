import React from 'react'



/* Founder story as a full-bleed photo band, built like the "Rigorous quality
 * standards" banner: rounded card across the bordered column, the lab
 * portrait filling it, the quote in white on the dark right half of the
 * frame. Below 960px the photo stacks above the quote on the dark card.
 * Styling in ../stylesheets/founder-story.css.
 *
 * The photo is AI-generated from her headshot (light-brand/imagery/
 * nina-lab-v1-real-b.png). Needs her sign-off before it goes live.
 *
 * The common enemy is the injected synthetic hormone, not the needle and not
 * the pharmaceutical industry. Three framings were tried and dropped:
 *
 *  - Pharma as villain. The reader already wants the drug and cannot get it
 *    or afford it, so attacking the drug attacks their own decision. It also
 *    invites a benchmark against semaglutide on efficacy, which this product
 *    loses, and it is how a supplement talks itself into a drug claim.
 *  - "Ill enough to qualify". Dead. Telehealth made prescriptions easy to
 *    get, so the gatekeeping story no longer rings true.
 *  - The needle on its own. Too weak. A needle is an inconvenience; a
 *    synthetic hormone is a question about your own body.
 *
 * She never says the injections do not work. She opens by saying they do,
 * because she made them, and a defector who trashes her old work reads as
 * bitter rather than credible.
 *
 * UNCONFIRMED — "nine years" is not verified, and the employer is left
 * unnamed on purpose. A real name needs her exit agreement checked first, and
 * the obvious candidate is a direct competitor. The side-effects line about
 * GLP-1 drugs is defensible but wants a citation on file. */

const OUR_STORY_URL = '#'

/* `compact` is a shorter cut of the same band, shown under the full one on
 * /light for comparison. Keep one once Steffen picks. */
function FounderStory({ compact = false }: { compact?: boolean }) {
    return (
        <section className={compact ? 'fs fs--compact' : 'fs'} aria-label={'From our founder'}>
            <div className={'fs-card'}>
                <div className={'fs-photo'}>
                    <img
                        src={'/images/founder-nina-lab.webp'}
                        alt={'Dr. Nina Berg, PhD, in a LIGHT lab coat'}
                        width={2400}
                        height={1357}
                        loading={'lazy'}
                        decoding={'async'}
                    />
                </div>
                <div className={'fs-inner'}>
                <div className={'fs-quote'}>
                <blockquote className={'fs-blockquote'}>
                    <p className={'fs-text'}>
                        I spent nine years in big pharma developing GLP-1 drugs.
                        They work, but the side effects are real. I wanted to make
                        something that reduces fat without muscle loss, naturally.
                    </p>
                    <p className={'fs-name'}>Dr. Nina Berg, PhD</p>
                    <p className={'fs-role'}>Microbiologist and Co-founder, LIGHT</p>
                </blockquote>
                {/* TODO: no LIGHT "our story" page exists yet. /about is still
                    the Timeline copy, so this points nowhere until there is one. */}
                <a className={'fs-button'} href={OUR_STORY_URL}>Our story</a>
                </div>
                </div>
            </div>
        </section>
    )
}


export default FounderStory

import React from 'react'

import { MILESTONES } from './TransformationTimeline.tsx'
import VideoThumbnail from './VideoThumbnail.tsx'


/* The arc of the first ninety days, with one piece of footage instead of six.
 *
 * Three things make this version lighter than the one above it.
 *
 * Four steps, not six, and each one on a different benefit. The six were all
 * appetite: food noise, snacking, portions, the same promise three times over.
 * These four go arrival, energy, body composition, steady state, which is the
 * product brief's own set of pillars in the order someone experiences them.
 * Day 02 and Day 14 went because they said what Hour 08 and Day 07 already do.
 *
 * Day 30 is deliberately "fat comes off, muscle stays" rather than a number on
 * a scale. It is the one thing this product claims that an injection does not,
 * and the trial supports it: body fat down 3.8% on DEXA with lean mass
 * unchanged from baseline.
 *
 * One sentence per step, from the `short` field on the milestone rather than
 * the full body.
 *
 * One video, and it is the first step rather than a banner above them. The
 * film was sitting outside the sequence doing nothing but setting a mood;
 * laid under Hour 08's own words it becomes the step, which also means the
 * four steps start level with each other instead of after a preamble. The
 * other three get a marker on the rail and nothing else, and lose nothing by
 * it: a mitochondrion render does not illustrate "the afternoon craving stops
 * arriving on schedule".
 *
 * Styling in ../stylesheets/timeline-simple.css.
 */

// Shown in this order. The rest of MILESTONES still drives the version above.
const SHOWN = ['Hour 08', 'Day 07', 'Day 30', 'Day 90+']

const STEPS = SHOWN
    .map(label => MILESTONES.find(m => m.label === label))
    .filter((m): m is NonNullable<typeof m> => Boolean(m))


function TransformationTimelineSimple() {
    return (
        <section className={'tls'} aria-labelledby={'tls-title'}>
            <div className={'tls-inner'}>
                <h2 className={'tls-title'} id={'tls-title'}>
                    What to expect in your first days
                </h2>

                <ol className={'tls-rail'}>
                    {STEPS.map((milestone, i) => {
                        const onFilm = i === 0 && Boolean(milestone.videoSrc)
                        const copy = (
                            <>
                                <p className={'tls-label'}>{milestone.label}</p>
                                <h3 className={'tls-heading'}>{milestone.heading}</h3>
                                <p className={'tls-body'}>
                                    {milestone.short ?? milestone.body}
                                </p>
                            </>
                        )

                        return (
                            <li
                                className={onFilm ? 'tls-step tls-step--film' : 'tls-step'}
                                key={milestone.label}
                            >
                                {/* Drawn here rather than as a ::before so the
                                    connecting line can be one element behind
                                    the row, which keeps it from breaking when
                                    a step's copy wraps taller than its
                                    neighbours. */}
                                <span className={'tls-marker'} aria-hidden={'true'} />

                                {onFilm ? (
                                    <div className={'tls-card'}>
                                        <VideoThumbnail
                                            src={milestone.videoSrc}
                                            title={milestone.videoTitle ?? milestone.label}
                                            className={'tls-video'}
                                        />
                                        <div className={'tls-overlay'}>{copy}</div>
                                    </div>
                                ) : copy}
                            </li>
                        )
                    })}
                </ol>
            </div>
        </section>
    )
}


export default TransformationTimelineSimple

import React from 'react'


/* Timeline's opening quote mark, copied from get.timeline.com/lp/muscle-meta
 * where it sits above Dr. Singh's pull quote. Two solid slabs with a bevel cut
 * off the lower left of each, not a typographic glyph, so it does not shift
 * with the serif it sits above.
 *
 * Their exact path and viewBox. They render it at 20x18 and fill it with
 * gray.300; ours takes currentColor so the colour stays in the stylesheet
 * beside everything else in the band. */

export const Quote_mark = () => {
    return (
        <svg
            viewBox={'0 0 19.52 17.472'}
            focusable={'false'}
            aria-hidden={'true'}
            xmlns={'http://www.w3.org/2000/svg'}
        >
            <path
                d={'M 8 9.472 L 8 17.472 L 0 17.472 L 0 8.896 L 4.16 0 L 8.256 0 L 4.544 9.472 Z M 19.264 9.472 L 19.264 17.472 L 11.264 17.472 L 11.264 8.896 L 15.424 0 L 19.52 0 L 15.808 9.472 Z'}
                fill={'currentColor'}
            ></path>
        </svg>
    )
}


export default Quote_mark

import React from 'react'

import LightWordmark from '../../components/icons/LightWordmark.tsx'
import '../../stylesheets/comparison-table.css'


/* "How LIGHT is different" — LIGHT against GLP-1 drugs and herbal supplements.
 *
 * Laid out like Mars Men's "The Mars Men difference" table (centred headline,
 * short text answers, a highlighted brand column),
 * styled like systemlabs.com: mono caps, hairlines and a bracketed, solid
 * black LIGHT column. "?" is the honest answer for most herbal blends.
 *
 * UNCONFIRMED: LIGHT's muscle row and its "Clinically backed" cell both rest
 * on the 8-week SC-01 study. Neither should go live without it on file. The
 * GLP-1 muscle-loss line is documented for semaglutide and tirzepatide but
 * wants a citation on file. */

/* No row-name column (2026-10-28): each cell says its whole point, so the
 * row's subject is written into the answer ("2 tablets a day", not
 * "Convenience: 2 tablets a day"), kept as short as the old answers. Where
 * a word is not needed, a square badge stands in: "?" for "it depends on the
 * product", and ✓ / ✕ once LIGHT's cell has named the row. Each row is LIGHT, GLP-1 drugs, herbal supplements, in that
 * order; `key` only keeps React's list keys stable. */
type Row = { key: string, cells: [string, string, string] }

export const ROWS: Row[] = [
    { key: 'approach', cells: ['Yeast-derived peptide', 'Synthetic hormone', 'Plant extracts'] },
    { key: 'muscle', cells: ['No muscle loss', 'Up to 50% is muscle', '?'] },
    { key: 'format', cells: ['2 tablets a day', 'Injections', '?'] },
    { key: 'glp1', cells: ['Supports GLP-1', 'Bypasses GLP-1', '?'] },
    { key: 'prescription', cells: ['Prescription not needed', 'Prescription needed', 'Prescription not needed'] },
    { key: 'evidence', cells: ['Clinically backed', '✓', '✕'] },
]


const BADGES: Record<string, { label: string, yes?: boolean }> = {
    '?': { label: 'Varies' },
    '✓': { label: 'Yes', yes: true },
    '✕': { label: 'No' },
}

export function ComparisonCell({ text }: { text: string }) {
    const badge = BADGES[text]
    if (!badge) return <>{text}</>
    return <span className={badge.yes ? 'ct-badge ct-badge--yes' : 'ct-badge'} aria-label={badge.label}>{text}</span>
}


function ComparisonBand() {
    return (
        <section className={'ct'} aria-labelledby={'ct-title'}>
            <div className={'ct-card'}>
            <h2 className={'ct-title'} id={'ct-title'}>How LIGHT is different</h2>

            <div className={'ct-table'} role={'table'}>
                <div className={'ct-panel'} aria-hidden={'true'}>
                    <span className={'ct-corner ct-corner--tl'} />
                    <span className={'ct-corner ct-corner--tr'} />
                    <span className={'ct-corner ct-corner--bl'} />
                    <span className={'ct-corner ct-corner--br'} />
                </div>

                <div className={'ct-row ct-row--head'} role={'row'}>
                    <div className={'ct-cell ct-cell--brand'} role={'columnheader'}>
                        <span className={'ct-brand'}><LightWordmark /></span>
                    </div>
                    <div className={'ct-cell ct-cell--head'} role={'columnheader'}>
                        GLP-1 drugs
                    </div>
                    <div className={'ct-cell ct-cell--head'} role={'columnheader'}>Herbal supplements</div>
                </div>

                {ROWS.map(row => (
                    <div className={'ct-row'} role={'row'} key={row.key}>
                        {row.cells.map((cell, i) => (
                            <div className={i === 0 ? 'ct-cell ct-cell--brand' : 'ct-cell'} role={'cell'} key={i}>
                                <ComparisonCell text={cell} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {/* Source for the drug column's muscle row (2026-11-20). DEXA reviews
                of GLP-1 drugs put lean mass at 15–40% of the weight lost; one
                older review says 20–50%. Steffen chose 50% on 2026-11-20, knowing
                it rests on that one review. Lean mass on DEXA includes more than
                skeletal muscle. */}
            <p className={'ct-note'} style={{ marginTop: 16, fontSize: 12, opacity: 0.6, textAlign: 'center' }}>
                *Share of weight lost as lean mass in published DEXA studies of GLP-1 drugs.
            </p>
            </div>
        </section>
    )
}


export default ComparisonBand

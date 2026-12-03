import React, { useLayoutEffect, useRef } from 'react'
import '../../stylesheets/compare-glass.css'
import { useNear } from '../../lib/useNear.ts'

/* "How LIGHT is different" redone in seed.com's glass-table style
 * (2026-11-22), in place of ComparisonBand on /light. Same rows as before,
 * with neutral row names and each column's answer written out; LIGHT's
 * sits in the highlighted column.
 * ComparisonBand stays in the code because the home page uses its rows.
 * The 50% figure is the house number; its source note sits under the table. */
// Each column gives its own answer, LIGHT's in the highlighted column under
// its pill. The row names (label) were taken off the page on 2026-11-22 as
// confusing; they stay here as the React keys and for reading the code.
const ROWS = [
    { label: 'Active ingredient', light: 'Yeast-derived peptide', drugs: 'Synthetic hormone', herbal: 'Plant extracts' },
    { label: 'Muscle', light: 'No muscle loss', drugs: 'Up to 50% is muscle', herbal: 'Varies' },
    { label: 'How you take it', light: '2 tablets a day', drugs: 'Weekly injections', herbal: 'Varies' },
    { label: 'GLP-1', light: 'Supports your own GLP-1', drugs: 'Bypasses your GLP-1', herbal: 'Varies' },
    { label: 'Prescription', light: 'No prescription needed', drugs: 'Prescription needed', herbal: 'No prescription needed' },
    { label: 'Clinical evidence', light: 'Clinically backed', drugs: 'Clinically backed', herbal: 'Rarely tested' },
]

// "?" renders as a small round badge rather than a bare character.
function Cell({ text }: { text: string }) {
    if (text === '?') return <span className={'cg-q'} aria-label={'Not comparable'}>?</span>
    return <>{text}</>
}

function CompareGlass() {
    const tableRef = useRef<HTMLTableElement>(null)
    // Size the column highlight to run from the header to the last row.
    useLayoutEffect(() => {
        const table = tableRef.current
        if (!table) return
        const set = () => {
            const head = table.querySelector('.cg-head .cg-col-light') as HTMLElement | null
            const rows = table.querySelectorAll('.cg-row')
            const last = rows[rows.length - 1] as HTMLElement | undefined
            if (!head || !last) return
            const h = last.getBoundingClientRect().bottom - head.getBoundingClientRect().top + 8
            table.style.setProperty('--cg-col-h', `${Math.round(h)}px`)
        }
        set()
        window.addEventListener('resize', set)
        return () => window.removeEventListener('resize', set)
    }, [])

    // Background clip loads only once it is near the screen (speed pass 2026-12-03).
    const bgRef = useRef<HTMLDivElement>(null)
    const near = useNear(bgRef)

    return (
        <section className={'cg'} aria-labelledby={'cg-title'}>
            <div className={'cg-bg'} aria-hidden={'true'} ref={bgRef}>
                <video src={near ? '/videos/light-glow-spin.mp4' : undefined} poster={'/images/light-glow-spin-poster.webp'} autoPlay muted loop playsInline preload={'metadata'} />
            </div>
            <div className={'cg-inner'}>
                <h2 className={'cg-title'} id={'cg-title'}>How LIGHT is different:</h2>
                <div className={'cg-wrap'}>
                    <div className={'cg-card'}>
                    {/* Phone: the table scrolls sideways inside the card. */}
                    <div className={'cg-scroll'}>
                    <table className={'cg-table'} ref={tableRef}>
                        <thead>
                            <tr className={'cg-head'}>
                                {/* Bottle over LIGHT and the pen over the drugs, as on
                                    Tonum's table (2026-11-27). Herbal keeps an empty
                                    slot so all three labels line up. */}
                                <th className={'cg-col-light'} scope={'col'}>
                                    <div className={'cg-media'}><img src={'/images/compare-light-bottle.webp'} alt={'LIGHT bottle'} className={'cg-img-bottle'} loading={'lazy'} /></div>
                                    <span className={'cg-pill'}>LIGHT</span>
                                </th>
                                <th className={'cg-other'} scope={'col'}>
                                    <div className={'cg-media'}><img src={'/images/compare-injection-pen.webp'} alt={'GLP-1 injection pen'} className={'cg-img-pen'} loading={'lazy'} /></div>
                                    GLP-1 drugs
                                </th>
                                <th className={'cg-other'} scope={'col'}>
                                    <div className={'cg-media'} aria-hidden={'true'} />
                                    Herbal supplements
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {ROWS.map(r => (
                                <tr className={'cg-row'} key={r.label}>
                                    <td className={'cg-col-light'}><div className={'cg-light-cell'}>{r.light}</div></td>
                                    <td><div className={'cg-other-cell'}><Cell text={r.drugs} /></div></td>
                                    <td><div className={'cg-other-cell'}><Cell text={r.herbal} /></div></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
                    <p className={'cg-swipe'} aria-hidden={'true'}>Swipe to compare →</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CompareGlass

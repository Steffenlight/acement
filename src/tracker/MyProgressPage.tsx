import React, { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import LightWordmark from '../components/icons/LightWordmark.tsx'
import { getTracker, saveCheckin, deleteTracker, logDose, doseStats, GUARANTEE_DAYS, GUARANTEE_WINDOW, type TrackerData, type Checkin } from './trackerApi.ts'
import '../stylesheets/tracker.css'

/* "My progress": the 12-week tracker bonus (Steffen 2026-12-01).
 * One page per customer, opened from her personal link in each tracker email.
 * Weekly check-in (cravings, energy, the two habits, waist), her charts, and a
 * note from her coach or an automatic reminder on top.
 * The two habits: "Kitchen closes after dinner. First meal: protein."
 * No weight question on purpose: weight moves slowly and a bad week makes
 * people quit. */

const REMINDERS: Record<number, string> = {
    0: 'Welcome. This first check-in is your starting point, so answer honestly. Everything after this is measured against it.',
    1: 'Week 1 done. Most people notice the evenings first. Keep the kitchen closed after dinner.',
    2: 'Two weeks in. If breakfast is the hard one, keep it simple: Greek yogurt or two eggs counts.',
    4: 'One month. Look at your cravings line below and compare it with week 0.',
    8: 'Week 8. This is when the habits start to feel normal. Keep going.',
    12: 'Week 12. You made it. Look at where you started.',
}
const reminderFor = (w: number) => {
    const keys = Object.keys(REMINDERS).map(Number).filter(k => k <= w)
    return REMINDERS[Math.max(...keys)]
}

function Scale({ label, hint, value, onChange, from, to, ends }: {
    label: string; hint?: string; value: number | null; onChange: (n: number) => void
    from: number; to: number; ends?: [string, string]
}) {
    const nums = Array.from({ length: to - from + 1 }, (_, i) => from + i)
    return (
        <fieldset className={'tk-q'}>
            <legend className={'tk-q-label'}>{label}</legend>
            {hint && <p className={'tk-q-hint'}>{hint}</p>}
            <div className={'tk-scale'} data-count={nums.length}>
                {nums.map(n => (
                    <button key={n} type={'button'} className={'tk-dot'} data-on={value === n}
                        aria-pressed={value === n} onClick={() => onChange(n)}>{n}</button>
                ))}
            </div>
            {ends && <div className={'tk-ends'}><span>{ends[0]}</span><span>{ends[1]}</span></div>}
        </fieldset>
    )
}

function LineChart({ title, rows, field, max, min = 0, lowerIsBetter, unit }: {
    title: string; rows: Checkin[]; field: keyof Checkin; max: number; min?: number; lowerIsBetter?: boolean; unit?: string
}) {
    const pts = rows.filter(r => r[field] != null).map(r => ({ w: r.week, v: Number(r[field]) }))
    const W = 300, H = 110, P = 14
    const x = (w: number) => P + (w / 12) * (W - 2 * P)
    const y = (v: number) => H - P - ((v - min) / (max - min || 1)) * (H - 2 * P)
    const first = pts[0], last = pts[pts.length - 1]
    const delta = first && last && pts.length > 1 ? last.v - first.v : null
    const good = delta != null && (lowerIsBetter ? delta < 0 : delta > 0)
    return (
        <div className={'tk-chart'}>
            <div className={'tk-chart-head'}>
                <span className={'tk-chart-title'}>{title}</span>
                {last && <span className={'tk-chart-now'}>{last.v}{unit}
                    {delta != null && delta !== 0 && <em data-good={good}>{delta > 0 ? '+' : ''}{Math.round(delta * 10) / 10} since week {first.w}</em>}
                </span>}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className={'tk-chart-svg'} role={'img'} aria-label={`${title} by week`}>
                {[0, 4, 8, 12].map(w => <line key={w} x1={x(w)} x2={x(w)} y1={P} y2={H - P} className={'tk-grid'} />)}
                {pts.length > 1 && <polyline points={pts.map(p => `${x(p.w)},${y(p.v)}`).join(' ')} className={'tk-line'} />}
                {pts.map(p => <circle key={p.w} cx={x(p.w)} cy={y(p.v)} r={3.5} className={'tk-pt'} />)}
            </svg>
            <div className={'tk-axis'}><span>Week 0</span><span>4</span><span>8</span><span>12</span></div>
        </div>
    )
}

function HabitBars({ rows }: { rows: Checkin[] }) {
    return (
        <div className={'tk-chart'}>
            <div className={'tk-chart-head'}><span className={'tk-chart-title'}>Your two habits, days per week</span></div>
            <div className={'tk-habits'}>
                {Array.from({ length: 13 }, (_, w) => {
                    const r = rows.find(c => c.week === w)
                    return (
                        <div key={w} className={'tk-hcol'} title={`Week ${w}`}>
                            <div className={'tk-hbars'}>
                                <i className={'tk-hbar tk-hbar--k'} style={{ height: `${((r?.kitchen_closed ?? 0) / 7) * 100}%` }} />
                                <i className={'tk-hbar tk-hbar--p'} style={{ height: `${((r?.protein_bfast ?? 0) / 7) * 100}%` }} />
                            </div>
                            <span>{w}</span>
                        </div>
                    )
                })}
            </div>
            <div className={'tk-legend'}><span><i className={'tk-hbar--k'} />Kitchen closed after dinner</span><span><i className={'tk-hbar--p'} />Protein breakfast</span></div>
        </div>
    )
}

/* Daily dose log + guarantee counter (Steffen 2026-12-03). The money-back
 * guarantee needs 80 of 90 days logged; the terms live only on the Refund
 * Policy page, so this card shows the counter and a link, nothing more. */
function DoseCard({ data, onLog, busy, consent, setConsent }: {
    data: TrackerData; onLog: () => void; busy: boolean; consent: boolean; setConsent: (b: boolean) => void
}) {
    const st = doseStats(data.dose_days)
    const pct = Math.min(100, (st.logged / GUARANTEE_DAYS) * 100)
    return (
        <section className={'tk-card tk-dose'}>
            <div className={'tk-dose-head'}>
                <p className={'tk-dose-count'}><b>{st.logged}</b>/{GUARANTEE_DAYS}<span> days logged</span></p>
                {st.started && <p className={'tk-dose-day'}>Day {st.dayOfWindow} of {GUARANTEE_WINDOW}</p>}
            </div>
            <div className={'tk-dose-bar'} role={'progressbar'} aria-valuemin={0} aria-valuemax={GUARANTEE_DAYS} aria-valuenow={st.logged}><i style={{ width: `${pct}%` }} /></div>
            {st.loggedToday ? (
                <p className={'tk-dose-done'}>✓ Today is logged</p>
            ) : (<>
                {!data.consented && (
                    <label className={'tk-consent'}>
                        <input type={'checkbox'} checked={consent} onChange={e => setConsent(e.target.checked)} />
                        <span>I agree that LIGHT stores what I log here to show my progress and to help my coach. I can delete it at any time. <Link to={'/policy#health-data'} target={'_blank'}>Consumer Health Data Policy</Link></span>
                    </label>
                )}
                <button type={'button'} className={'tk-cta'} disabled={busy || !(data.consented || consent)} onClick={onLog}>{busy ? 'Saving…' : 'I took LIGHT today'}</button>
            </>)}
            <Link to={'/policy#refund'} className={'tk-dose-terms'}>Guarantee terms</Link>
        </section>
    )
}

export default function MyProgressPage() {
    const { token = '' } = useParams()
    const [data, setData] = useState<TrackerData | null>(null)
    const [error, setError] = useState(false)
    const [editing, setEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [cravings, setCravings] = useState<number | null>(null)
    const [energy, setEnergy] = useState<number | null>(null)
    const [kitchen, setKitchen] = useState<number | null>(null)
    const [protein, setProtein] = useState<number | null>(null)
    const [waist, setWaist] = useState('')
    const [consent, setConsent] = useState(false)
    const [logging, setLogging] = useState(false)

    useEffect(() => {
        document.title = 'My progress · LIGHT'
        const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m)
        getTracker(token).then(setData).catch(() => setError(true))
        return () => { m.remove() }
    }, [token])

    const thisWeek = useMemo(() => data?.checkins.find(c => c.week === data.week) ?? null, [data])
    const showForm = data && (!thisWeek || editing)

    useEffect(() => {
        if (editing && thisWeek) {
            setCravings(thisWeek.cravings); setEnergy(thisWeek.energy); setKitchen(thisWeek.kitchen_closed)
            setProtein(thisWeek.protein_bfast); setWaist(thisWeek.waist_in != null ? String(thisWeek.waist_in) : '')
        }
    }, [editing, thisWeek])

    const ready = cravings != null && energy != null && kitchen != null && protein != null && (data?.consented || consent)

    const submit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!ready || !data) return
        setSaving(true)
        try {
            const w = parseFloat(waist)
            setData(await saveCheckin(token, { cravings: cravings!, energy: energy!, kitchen: kitchen!, protein: protein!, waist: isFinite(w) ? w : null, consent }))
            setEditing(false)
        } catch { setError(true) } finally { setSaving(false) }
    }

    const log = async () => {
        if (!data) return
        setLogging(true)
        try { setData(await logDose(token, consent)) } catch { setError(true) } finally { setLogging(false) }
    }

    const remove = async () => {
        if (!window.confirm('Delete all your check-ins? This cannot be undone.')) return
        await deleteTracker(token); setData(null); setError(false)
        window.location.replace('/')
    }

    return (
        <main className={'tk'}>
            <header className={'tk-top'}>
                <Link to={'/'} className={'tk-logo'} aria-label={'LIGHT home'}><LightWordmark /></Link>
            </header>

            {error && <p className={'tk-card tk-err'}>We couldn't load your page. Try the link in your latest email again, or write to support@lighthealth.co.</p>}
            {!data && !error && <p className={'tk-loading'}>Loading your progress…</p>}

            {data && <>
                <section className={'tk-hero'}>
                    <p className={'tk-kicker'}>Week {data.week} of 12</p>
                    <h1 className={'tk-h1'}>{data.first_name ? `${data.first_name}'s progress` : 'Your progress'}</h1>
                    <div className={'tk-weeks'} aria-hidden={'true'}>
                        {Array.from({ length: 13 }, (_, w) => <i key={w} data-done={data.checkins.some(c => c.week === w)} data-now={w === data.week} />)}
                    </div>
                </section>

                <DoseCard data={data} onLog={log} busy={logging} consent={consent} setConsent={setConsent} />

                <section className={'tk-card tk-note'} data-coach={!!data.coach_note}>
                    <p className={'tk-note-from'}>{data.coach_note ? 'From your coach' : 'This week'}</p>
                    <p className={'tk-note-text'}>{data.coach_note || reminderFor(data.week)}</p>
                </section>

                <section className={'tk-card tk-rules'}>
                    <p className={'tk-rules-title'}>Your two habits</p>
                    <ol>
                        <li><b>Kitchen closes after dinner.</b> Nothing more until breakfast.</li>
                        <li><b>First meal: protein.</b> Take your LIGHT with it. Greek yogurt, eggs or cottage cheese all count.</li>
                    </ol>
                </section>

                {showForm ? (
                    <form className={'tk-card tk-form'} onSubmit={submit}>
                        <h2 className={'tk-h2'}>{data.week === 0 ? 'Your starting point' : `Week ${data.week} check-in`}</h2>
                        <p className={'tk-sub'}>Five quick questions about the last 7 days.</p>
                        <Scale label={'How strong were your cravings?'} value={cravings} onChange={setCravings} from={1} to={5} ends={['Low', 'High']} />
                        <Scale label={'How was your energy?'} value={energy} onChange={setEnergy} from={1} to={5} ends={['Low', 'High']} />
                        <Scale label={'How many nights did the kitchen close after dinner?'} value={kitchen} onChange={setKitchen} from={0} to={7} />
                        <Scale label={'How many days did you have protein at breakfast?'} value={protein} onChange={setProtein} from={0} to={7} />
                        <label className={'tk-q'}>
                            <span className={'tk-q-label'}>Waist, in inches <span className={'tk-opt'}>(optional)</span></span>
                            <span className={'tk-q-hint'}>Measure at your belly button, same time of day each week.</span>
                            <input className={'tk-input'} inputMode={'decimal'} value={waist} onChange={e => setWaist(e.target.value.replace(/[^0-9.]/g, ''))} placeholder={'e.g. 34.5'} />
                        </label>
                        {!data.consented && (
                            <label className={'tk-consent'}>
                                <input type={'checkbox'} checked={consent} onChange={e => setConsent(e.target.checked)} />
                                <span>I agree that LIGHT stores these answers to show my progress and to help my coach. I can delete them at any time. <Link to={'/policy#health-data'} target={'_blank'}>Consumer Health Data Policy</Link></span>
                            </label>
                        )}
                        <button type={'submit'} className={'tk-cta'} disabled={!ready || saving}>{saving ? 'Saving…' : 'Save this week'}</button>
                    </form>
                ) : (
                    <section className={'tk-card tk-done'}>
                        <p className={'tk-done-title'}>✓ Week {data.week} is done</p>
                        <p className={'tk-sub'}>Your next check-in opens in week {Math.min(12, data.week + 1)}. We'll email you.</p>
                        <button type={'button'} className={'tk-link'} onClick={() => setEditing(true)}>Change this week's answers</button>
                    </section>
                )}

                {data.checkins.length > 0 && (
                    <section className={'tk-charts'}>
                        <h2 className={'tk-h2'}>Your 12 weeks</h2>
                        <LineChart title={'Cravings'} rows={data.checkins} field={'cravings'} min={1} max={5} lowerIsBetter />
                        <LineChart title={'Energy'} rows={data.checkins} field={'energy'} min={1} max={5} />
                        <HabitBars rows={data.checkins} />
                        {data.checkins.some(c => c.waist_in != null) && (() => {
                            const vals = data.checkins.map(c => c.waist_in).filter((v): v is number => v != null)
                            return <LineChart title={'Waist'} rows={data.checkins} field={'waist_in'} min={Math.floor(Math.min(...vals) - 2)} max={Math.ceil(Math.max(...vals) + 1)} lowerIsBetter unit={'"'} />
                        })()}
                    </section>
                )}

                <footer className={'tk-foot'}>
                    <p>Questions? Reply to any LIGHT email or write to support@lighthealth.co.</p>
                    <button type={'button'} className={'tk-link tk-link--quiet'} onClick={remove}>Delete my tracker data</button>
                </footer>
            </>}
        </main>
    )
}

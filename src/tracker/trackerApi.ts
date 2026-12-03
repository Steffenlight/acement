/* Data layer for the 12-week tracker ("My progress", /me/:token).
 *
 * Talks to Supabase through three RPC functions (supabase/tracker.sql) with the
 * public anon key, so no secret lives in the site. The token in the URL is the
 * customer's Klaviyo profile id, put in her personal link by every tracker
 * email ({{ person.KlaviyoID }}).
 *
 * Until SUPABASE_URL / SUPABASE_ANON_KEY are filled in, or for any token that
 * starts with "demo", it runs on localStorage so the page can be previewed.
 */

export const SUPABASE_URL = ''       // e.g. https://<ref>.supabase.co  (public)
export const SUPABASE_ANON_KEY = ''  // anon / publishable key            (public)

export type Checkin = {
    week: number
    cravings: number | null
    energy: number | null
    waist_in: number | null
    kitchen_closed: number | null
    protein_bfast: number | null
    updated_at?: string
}

export type TrackerData = {
    week: number
    created_at: string
    first_name: string | null
    consented: boolean
    has_coaching: boolean
    coach_note: string | null
    coach_note_at: string | null
    checkins: Checkin[]
    dose_days: string[]   // YYYY-MM-DD, her local dates she logged a dose
}

export type CheckinInput = {
    cravings: number
    energy: number
    waist: number | null
    kitchen: number
    protein: number
    consent: boolean
}

const live = (token: string) => !!SUPABASE_URL && !!SUPABASE_ANON_KEY && !token.startsWith('demo')

async function rpc<T>(fn: string, body: Record<string, unknown>): Promise<T> {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })
    if (!r.ok) throw new Error(`tracker ${fn} ${r.status}`)
    const text = await r.text()
    return (text ? JSON.parse(text) : null) as T
}

/* Her local calendar date, YYYY-MM-DD. */
export const localDay = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/* Guarantee rule (Refund Policy, 2026-12-03): 80 of 90 days logged, the 90 days
 * starting on the first logged day. */
export const GUARANTEE_DAYS = 80
export const GUARANTEE_WINDOW = 90
export function doseStats(days: string[], today = localDay()) {
    const sorted = [...new Set(days)].sort()
    const first = sorted[0] ?? null
    const dayNo = (s: string) => Math.round((Date.parse(s) - Date.parse(first!)) / 86400000)
    const logged = first ? sorted.filter(s => dayNo(s) < GUARANTEE_WINDOW).length : 0
    const dayOfWindow = first ? Math.min(GUARANTEE_WINDOW, dayNo(today) + 1) : 0
    return { logged, dayOfWindow, loggedToday: sorted.includes(today), started: !!first }
}

/* ---- demo store (localStorage) ---- */
const KEY = (t: string) => `light-tracker:${t}`
function demoLoad(token: string): TrackerData {
    const raw = localStorage.getItem(KEY(token))
    if (raw) {
        const d = JSON.parse(raw) as TrackerData
        d.week = Math.min(12, Math.floor((Date.now() - Date.parse(d.created_at)) / 604800000))
        d.dose_days ??= []
        return d
    }
    // A filled-in example so the chart has something to show: started 3 weeks ago.
    const created = new Date(Date.now() - 3 * 604800000 - 3600000).toISOString()
    // Demo doses: 21 days ago to yesterday, with two missed days.
    const dose_days = Array.from({ length: 21 }, (_, i) => localDay(new Date(Date.now() - (21 - i) * 86400000)))
        .filter((_, i) => i !== 6 && i !== 15)
    const d: TrackerData = {
        dose_days,
        week: 3, created_at: created, first_name: null, consented: true, has_coaching: false,
        coach_note: null, coach_note_at: null,
        checkins: [
            { week: 0, cravings: 4, energy: 2, waist_in: 36.5, kitchen_closed: 2, protein_bfast: 1 },
            { week: 1, cravings: 4, energy: 3, waist_in: 36.5, kitchen_closed: 4, protein_bfast: 3 },
            { week: 2, cravings: 3, energy: 3, waist_in: 36, kitchen_closed: 5, protein_bfast: 4 },
        ],
    }
    localStorage.setItem(KEY(token), JSON.stringify(d))
    return d
}

export async function getTracker(token: string): Promise<TrackerData> {
    if (!live(token)) return demoLoad(token)
    return rpc<TrackerData>('tracker_get', { p_token: token })
}

export async function saveCheckin(token: string, c: CheckinInput): Promise<TrackerData> {
    if (!live(token)) {
        const d = demoLoad(token)
        const row: Checkin = { week: d.week, cravings: c.cravings, energy: c.energy, waist_in: c.waist, kitchen_closed: c.kitchen, protein_bfast: c.protein }
        d.checkins = [...d.checkins.filter(x => x.week !== d.week), row].sort((a, b) => a.week - b.week)
        d.consented = d.consented || c.consent
        localStorage.setItem(KEY(token), JSON.stringify(d))
        return d
    }
    return rpc<TrackerData>('tracker_checkin', {
        p_token: token, p_cravings: c.cravings, p_energy: c.energy, p_waist: c.waist,
        p_kitchen: c.kitchen, p_protein: c.protein, p_consent: c.consent,
    })
}

export async function logDose(token: string, consent: boolean): Promise<TrackerData> {
    const day = localDay()
    if (!live(token)) {
        const d = demoLoad(token)
        d.dose_days = [...new Set([...d.dose_days, day])].sort()
        d.consented = d.consented || consent
        localStorage.setItem(KEY(token), JSON.stringify(d))
        return d
    }
    return rpc<TrackerData>('tracker_dose', { p_token: token, p_day: day, p_consent: consent })
}

export async function deleteTracker(token: string): Promise<void> {
    if (!live(token)) { localStorage.removeItem(KEY(token)); return }
    await rpc('tracker_delete', { p_token: token })
}

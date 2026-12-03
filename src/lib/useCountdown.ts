import { useEffect, useState } from 'react'

// Milliseconds left until `ends`, ticking each second; null with no end date.
export function useCountdown(ends?: Date): number | null {
    const [now, setNow] = useState(() => Date.now())
    const endsAt = ends?.getTime()
    useEffect(() => {
        if (endsAt === undefined) return
        const id = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(id)
    }, [endsAt])
    return endsAt !== undefined ? Math.max(0, endsAt - now) : null
}

// "4d 19h 12m" (with days) or "3h 12m". Seconds only under an hour.
export function formatLeft(ms: number, withDays = false): string {
    const s = Math.floor(ms / 1000)
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60
    if (withDays && d > 0) return `${d}d ${h}h ${m}m`
    const hours = d * 24 + h
    return hours > 0 ? `${hours}h ${m}m` : `${m}m ${sec}s`
}

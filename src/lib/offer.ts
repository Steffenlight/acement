// The live offer, in one place. Buy box, consent line, announcement bar and
// the Meta pixel all read from here, so a price or sale change is one edit.
//
// 2026-11-20: Primal Queen's "1st month free" structure (see
// ~/primal-queen-playbook/09-teardown-2026-11.md). 3-pack first order = 2 boxes
// at the $125 list ($250, 1 box free). Renews at $297 every 12 weeks. Monthly
// gets no free box. Renewal pricing needs the subscription app's first-order
// selling plan; until then Shopify charges the 3-month variant price ($249).
// 2026-11-23: first order $249 (3 x $83), was $250. Shopify variant updated too.

export const OFFER = {
    m3: { firstOrder: 249, renewal: 297, list: 375, every: '12 weeks', boxes: 3 },
    m1: { firstOrder: 125, renewal: 125, every: '4 weeks', boxes: 1 },
    boxList: 125,
}

// Rotating named sale. Each sale has a real end; after the last one ends the
// bar falls back to FALLBACK with no timer. Add the next sale before this one
// ends. Times are US Eastern.
export const SALES: { name: string; ends: string }[] = [
    { name: 'Black Friday', ends: '2026-12-01T00:00:00-05:00' },
]
export const FALLBACK_SALE = 'Launch offer'

export function currentSale(now = new Date()): { name: string; ends?: Date } {
    for (const s of SALES) {
        const ends = new Date(s.ends)
        if (ends > now) return { name: s.name, ends }
    }
    return { name: FALLBACK_SALE }
}

// Batch line near the button. Uses the current month's name.
export function batchLine(now = new Date()): string {
    const month = now.toLocaleString('en-US', { month: 'long', timeZone: 'America/New_York' })
    return `${month} batch: almost sold out`
}

// Same-day shipping cutoff. OFF until stock is at the 3PL and the cutoff is
// confirmed; then set enabled and the cutoff hour (US Eastern, 24h).
export const SHIP_TODAY = { enabled: false, cutoffHourET: 14 }

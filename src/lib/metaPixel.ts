// Meta Pixel helpers. The base snippet and fbq('init') live in index.html;
// purchases are tracked on Shopify's hosted checkout by the Facebook &
// Instagram sales channel, not here.

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void
        trybe?: Record<string, ((params: Record<string, unknown>) => void) | undefined>
    }
}

function track(event: string, params?: Record<string, unknown>) {
    window.fbq?.('track', event, params)
}

// Trybe creator-attribution pixel (snippet in index.html, served from
// track.lighthealth.co). pixel.js loads async, so wait up to 5s for it.
const TRYBE_PRODUCT = { productId: '7979622727887', productName: 'LIGHT SC-01', currency: 'USD' }

function trybe(method: string, params: Record<string, unknown>, triesLeft = 25) {
    const fn = window.trybe?.[method]
    if (typeof fn === 'function') { try { fn(params) } catch { /* never break the page */ } return }
    if (triesLeft > 0) setTimeout(() => trybe(method, params, triesLeft - 1), 200)
}

// Retail price per supply tier, matching the TIERS keys in shopifyCart.ts.
const TIER_VALUE: Record<string, number> = { m1: 125, m3: 249 } // first-order charge, see lib/offer.ts

function trackInitiateCheckout(tier: string) {
    const value = TIER_VALUE[tier] ?? TIER_VALUE.m3
    track('InitiateCheckout', { value, currency: 'USD', content_ids: [tier], num_items: 1 })
    trybe('checkout', { ...TRYBE_PRODUCT, price: value, value, quantity: 1 })
}

// One PageView per client-side route change, plus ViewContent on product pages.
function PixelRouteTracker() {
    const { pathname } = useLocation()
    useEffect(() => {
        track('PageView')
        if (pathname.startsWith('/light')) {
            track('ViewContent', { content_name: 'LIGHT SC-01', content_type: 'product' })
            trybe('productViewed', { ...TRYBE_PRODUCT, price: TIER_VALUE.m3 })
        }
    }, [pathname])
    return null
}

export { track, trackInitiateCheckout, PixelRouteTracker }

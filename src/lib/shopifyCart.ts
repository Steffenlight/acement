// Headless checkout: the site builds a Shopify cart through the Storefront API
// and sends the buyer to Shopify's hosted checkout. Cart calls use Shopify's
// tokenless access, so no Headless channel or access token is needed. The
// product must stay active and published to the Online Store channel.

import { trackInitiateCheckout } from './metaPixel.ts'

const SHOP_DOMAIN = 'sj0bzn-yp.myshopify.com'
const API_VERSION = '2026-07'

// One variant of LIGHT SC-01 per supply tier. sellingPlanId stays empty until
// the subscription app (Loop or similar) creates the 28-day and 84-day plans;
// until then the cart is a one-time purchase.
const TIERS: Record<string, { variantId: string, sellingPlanId?: string }> = {
    m3: { variantId: 'gid://shopify/ProductVariant/46463851659471' },
    m1: { variantId: 'gid://shopify/ProductVariant/46463851626703' },
}

const CART_CREATE = `mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
        cart { checkoutUrl }
        userErrors { field message }
    }
}`

async function checkoutUrlFor(tier: string): Promise<string> {
    trackInitiateCheckout(tier)
    const line = TIERS[tier] ?? TIERS.m3
    const response = await fetch(`https://${SHOP_DOMAIN}/api/${API_VERSION}/graphql.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: CART_CREATE,
            variables: { input: { lines: [{ merchandiseId: line.variantId, sellingPlanId: line.sellingPlanId, quantity: 1 }] } },
        }),
    })
    const { data, errors } = await response.json()
    const result = data?.cartCreate
    const problem = errors?.[0]?.message ?? result?.userErrors?.[0]?.message
    if (problem || !result?.cart?.checkoutUrl) throw new Error(problem ?? 'Shopify returned no checkout URL')
    return result.cart.checkoutUrl
}

export { checkoutUrlFor }

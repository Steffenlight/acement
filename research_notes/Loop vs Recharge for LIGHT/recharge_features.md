# Recharge features vs LIGHT's requirements (as of 2026-11-06)

Method notes for the report writer:

- support.getrecharge.com returned HTTP 403 to the fetch tool. I read those articles as rendered pages in the built-in browser. Items marked "(search excerpt)" came from a search tool's summary of a Recharge page, and I did not see the wording on the page itself. Treat them as weaker.
- One article could not be read: [Cancelling your Recharge account](https://support.getrecharge.com/hc/en-us/articles/360008682814-Cancelling-your-Recharge-account) redirected to a sign-in page.
- Only Shopify Checkout Integration (SCI) behaviour is reported. BigCommerce and Recharge Checkout material is excluded unless flagged.
- Pricing changed days ago. The billing article says the current Starter terms apply to stores installing on or after 2026-11-02. Search indexes and older copies still show $99 + 1.49% or 1.25% + 19c. Those figures are stale.
- Pricing page tier marks: I read the row-level "Feature included / not included" alt text from the DOM for the rows named in this document. Page: [getrecharge.com/pricing](https://getrecharge.com/pricing/).

## Requirement-by-requirement table

### Takeaway
LIGHT can run on Starter. Six items carry real caveats:

- Plans must use 4 and 12 weeks, because the plan builder does not support daily intervals.
- Email skip links still require a 6-digit passcode.
- No skip event is documented for Klaviyo.
- The payment-failure event is documented only in a gifting article.
- Retry timing is not configurable.
- Custom portal domain, JS SDK and Recharge Storefront API need Scale.

### Cited Findings

Status key: Supported / Partly / Not supported / Docs silent. "All" means Starter, Scale and Custom per the pricing page. "No plan gate stated" means the docs mention no tier, which is weaker than confirmed availability on Starter.

| # | Requirement | Status | Plan | Source | Paraphrase |
|---|---|---|---|---|---|
| 1a | Bill every 28 days | Supported as 4 weeks. Not as a "days" plan in the builder | No plan gate stated | [Create a Product Subscription Plan](https://support.getrecharge.com/hc/en-us/articles/33352577070999-How-to-create-a-Product-Subscription-Plan) | "Daily order intervals are not supported" when setting plan frequency |
| 1b | Bill every 84 days | Supported as 12 weeks | No plan gate stated | Same | Same builder rule applies |
| 1c | API interval units | Supported: day, week, month | API on All | [API: Create a subscription](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create) | `order_interval_unit` accepts day, week, month. Frequencies need not match the Plan |
| 1d | Same weekday | Partly. Explicit option exists but has side effects | No plan gate stated | [Charging on a specific day](https://support.getrecharge.com/hc/en-us/articles/360006293074-Charging-on-a-specific-day-of-the-week-or-month) | Specific day works only for weeks or months. A checkout on another day skips the next cycle by default |
| 1e | 84 tablets, one shipment, billed every 84 days | Docs silent on prepaid with charge = ship. Supported as a standard plan on an 84-count variant (inference) | n/a | [Prepaid](https://support.getrecharge.com/hc/en-us/articles/32581132524055-Offering-prepaid-subscriptions) | Prepaid means payment upfront for multiple deliveries. Charge interval must be a multiple of ship interval |
| 2a | Skip or delay link in email, no password | Partly: no password, but a 6-digit passcode | No plan gate stated. Enabled by the Klaviyo integration | [Quick Action URLs](https://support.getrecharge.com/hc/en-us/articles/360052553513-Recharge-Quick-Actions) | Called "login-free magic links", yet Recharge authenticates with a 6-digit passcode before acting |
| 2b | Direct portal link, no verification | Supported for 24 hours | No plan gate stated | [Metrics](https://support.getrecharge.com/hc/en-us/articles/9828306941207-Using-Recharge-metrics-to-trigger-Klaviyo-flows) | `customer_portal_link` gives direct access with no verification, expires after 24 hours |
| 2c | True one-click skip | Not supported natively. Buildable through Admin API (inference) | API on All | [API reference](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create) | Skip endpoints exist, such as `POST /addresses/{id}/charges/skip` |
| 3a | Klaviyo upcoming billing event | Supported | No plan gate stated | [Metrics](https://support.getrecharge.com/hc/en-us/articles/9828306941207-Using-Recharge-metrics-to-trigger-Klaviyo-flows) | "Order upcoming on ReCharge", 3 days before by default, adjustable |
| 3b | Klaviyo order confirmation event | Supported | Same | Same | "Order placed successfully on Recharge" for checkout or recurring |
| 3c | Klaviyo cancel plus reason | Supported | Same | Same | "Subscription cancelled on ReCharge", `{{ event.cancellation_reason }}` |
| 3d | Klaviyo payment failure | Partly. Named only in a gifting article | Same | [Gifting notifications](https://support.getrecharge.com/hc/en-us/articles/18899537294999-Sending-gifting-notifications-with-Klaviyo) | "Charge processing failed on ReCharge" used with an `error_type` filter. Absent from the main metrics article |
| 3e | Klaviyo skip event | Docs silent. Webhook exists | Webhooks: no gate seen | [Webhook list](https://developer.rechargepayments.com/2021-11/webhooks_endpoints) | Metrics article lists no skip metric. `subscription/skipped` webhook exists |
| 4a | Admin REST API, tokens | Supported | All | [Pricing](https://getrecharge.com/pricing/), [Recharge API](https://support.getrecharge.com/hc/en-us/articles/360008829993-Recharge-API) | "Robust and flexible API" marked included on all three. Only the JS SDK and Storefront API carry a plan note |
| 4b | Webhooks | Supported, no plan gate found | Docs silent on tier | [Recharge API](https://support.getrecharge.com/hc/en-us/articles/360008829993-Recharge-API) | API includes "event-driven webhooks" |
| 4c | JS SDK, Recharge Storefront API | Not on Starter | Scale and up | [Recharge API](https://support.getrecharge.com/hc/en-us/articles/360008829993-Recharge-API) | Only for Scale, Plus or Custom |
| 4d | Official write-capable AI or MCP | Not supported. Read-only analytics MCP only | Early Adopter, tier not stated | [Analytics MCP](https://support.getrecharge.com/hc/en-us/articles/43339934359319-Recharge-Analytics-MCP-Early-Adopter-Program) | Aggregate metrics only, read-only |
| 5a | Shopify Storefront API selling plan flow | Docs silent on Starter. Shopify documents the mechanism | Shopify's API | [Shopify subscriptions guide](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/products-collections/subscriptions), [CartLineInput](https://shopify.dev/docs/api/storefront/latest/input-objects/CartLineInput) | `cartCreate` takes `sellingPlanId` per line |
| 5b | Cart permalink with selling plan | Not supported | n/a | [Shopify permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks), [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility) | "Selling plans don't work with cart permalinks". Recharge says the same |
| 5c | Hosted portal from custom front end | Supported through magic link or passwordless login | All for portal | [Accessing the portal](https://support.getrecharge.com/hc/en-us/articles/360008829553-Accessing-the-customer-portal) | Login to the store account, tokenized link, or 4-digit code |
| 5d | Custom portal domain | Not on Starter | Scale and up | [Custom portal domain](https://support.getrecharge.com/hc/en-us/articles/4406123659927-Setting-up-a-custom-customer-portal-domain) | Scale, Plus or Custom. CNAME to domains.rechargeapps.com |
| 6a | Post-purchase upsell | Supported | All | [Pricing](https://getrecharge.com/pricing/), [Post-Purchase Cross-Sell](https://support.getrecharge.com/hc/en-us/articles/27446987572119-How-to-build-a-Post-Purchase-Cross-Sell-experience) | Post-purchase Cross-sell marked included on all |
| 6b | Upgrade 28-day to 84-day after checkout | Supported | Row included on All. "Upsell Swap" not named by tier | [Upsell Swap](https://support.getrecharge.com/hc/en-us/articles/40726989374743-How-to-set-up-a-Post-Purchase-Upsell-Swap) | Swaps to larger pack or different frequency from first recurring order. Example name "Upgrade to quarterly" |
| 6c | Coach adds coaching plan in admin | Supported for existing customer | No plan gate stated | [Manually adding a customer](https://support.getrecharge.com/hc/en-us/articles/360008682754-Manually-adding-a-customer-to-Recharge) | "Add Product" on the customer, set next charge date |
| 6d | Coaching via API | Supported | API on All | [API: Create a subscription](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create) | Needs address_id, intervals, next charge date, quantity, variant |
| 7a | Online cancel | Supported | All | [ARL](https://support.getrecharge.com/hc/en-us/articles/6600815298327-Automatic-Renewal-Law-ARL-and-Recharge) | Setting allows portal cancel. Default no minimum charges |
| 7b | One-click cancel by region | Supported (search excerpt plus ARL article) | No plan gate stated | [ARL](https://support.getrecharge.com/hc/en-us/articles/6600815298327-Automatic-Renewal-Law-ARL-and-Recharge) | One-click bypasses the survey. Region picker reported, Colorado preselected |
| 7c | Reasons and offers per reason | Supported | All ("Smart Cancellation Prevention") | [Cancellation Prevention](https://support.getrecharge.com/hc/en-us/articles/14627290928919-Getting-started-with-Cancellation-Prevention-flows) | Survey reason, tailored offers, gaming prevention |
| 7d | Cancel flow A/B testing | Conflict in docs | Unclear | [A/B testing](https://support.getrecharge.com/hc/en-us/articles/16535346290583-Using-A-B-testing-with-Flows) vs [Pricing](https://getrecharge.com/pricing/) | "Core functionality of all flows" vs "Subscriber journey A/B testing" listed under Scale |
| 8a | Retry schedule | Supported, not self-serve configurable | All | [Failed Payment Recovery](https://support.getrecharge.com/hc/en-us/articles/21158518425367-How-to-create-a-Failed-Payment-Recovery-strategy), [Order errors](https://support.getrecharge.com/hc/en-us/articles/22181648082839-Managing-order-errors) | Dynamic timing. Settings not editable, contact support |
| 8b | Segment retries by failure type | Partly, automatic only | All | Same | Timing uses error type. Hard declines excluded. No merchant control documented |
| 8c | Segment by payment method | Docs silent | n/a | n/a | No merchant-facing control found |
| 9a | Shopify Payments, Shop Pay, PayPal Express, Authorize.net | Supported | Shopify decides | [Payment processors](https://support.getrecharge.com/hc/en-us/articles/360008683494-Setting-up-and-managing-Payment-processors) | SCI table lists these, Stripe limited, Adyen |
| 9b | Braintree, high-risk gateways | Not on SCI list | n/a | Same, [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations) | Shopify lists only five gateways for third-party subscription apps |
| 9c | Non-Shopify checkout path | Not on Shopify | n/a | [API: Checkouts](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create), [SCI technical details](https://support.getrecharge.com/hc/en-us/articles/4403505928599-Understanding-Shopify-Checkout-Integration-technical-details-and-requirements) | Checkout endpoints only for BigCommerce and Custom. Checkouts on Shopify must go through Shopify |
| 9d | Shopify Payments drops merchant | Docs silent | n/a | n/a | No article on this. Nearest: disabling Shop Pay makes those charges fail |
| 9e | Vault portability, uninstall | Partly | n/a | [Migrating away](https://support.getrecharge.com/hc/en-us/articles/12394488475671-Migrating-away-from-Recharge), [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations) | Shopify holds payment methods. Contracts and payment info survive app uninstall |
| 10a | SMS | Scale included. Add-on for Starter per one doc | Conflict | [Concierge SMS](https://support.getrecharge.com/hc/en-us/articles/31411483441815-Concierge-SMS-Powered-by-AI), [Pricing](https://getrecharge.com/pricing/) | Paid add-on for Custom and Starter. Scale list adds it with +$0.03 US per segment |
| 10b | Cohort analytics | Supported | All (R&R analytics excluded) | [Pricing](https://getrecharge.com/pricing/), [Analytics MCP](https://support.getrecharge.com/hc/en-us/articles/43339934359319-Recharge-Analytics-MCP-Early-Adopter-Program) | Analytics rows on all. Cohort performance named as a data category |
| 10c | Spend-based rewards, loyalty | Add-on | Add-on, access depends on plan | [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing), [Rewards](https://support.getrecharge.com/hc/en-us/articles/22109154860311-Getting-started-with-Rewards) | Loyalty is an add-on, separate invoice line. No price published. Spend-based trigger not confirmed |
| 10d | Bundles | Not on Starter | Scale and up | [Pricing](https://getrecharge.com/pricing/) | Bundle rows not included on Starter |
| 10e | Gifts | Surprise and delight not on Starter. Gift subscriptions exist | Mixed | [Pricing](https://getrecharge.com/pricing/), [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility) | Gifting row Scale and up. Gift subscriptions tier not stated |
| 10f | Order tags for ShipBob | Supported, can lag | No plan gate stated | [Order tags](https://support.getrecharge.com/hc/en-us/articles/360008829873-Using-Shopify-order-and-customer-tags) | Subscription, First Order, Recurring Order, Prepaid. Delay of 30+ minutes possible |
| 10g | Shopify Flow | Partly | No plan gate stated | [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility), [Flow guide](https://docs.getrecharge.com/docs/using-shopify-flow-to-identify-subscription-products) | Uses Shopify triggers. No Recharge-specific Flow triggers found |
| 10h | Social Snowball recurring commissions | Supported per Social Snowball | Their doc names no Recharge plan | [Social Snowball](https://help.socialsnowball.io/en/articles/10421734-integrating-social-snowball-with-recharge-to-create-recurring-commissions) | Toggle plus Recharge selection. Not on Recharge's own supported-apps text that I read |
| 10i | Price lock | Default behaviour, not a named feature | No plan gate stated | [Changing prices](https://support.getrecharge.com/hc/en-us/articles/360008681974-Changing-the-price-of-subscription-products) (search excerpt) | Existing subscribers keep old price after a Shopify price change |
| 10j | Discounts | Supported, with limits | All for plan discounts. Tiered is Scale | [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility) | Fixed, percent and free shipping supported on subscriptions |
| 11a | Support | 24/7 in-app bot, live agent weekdays | Same on Starter and Scale, Custom faster | [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing), [Contacting support](https://support.getrecharge.com/hc/en-us/articles/360008830153-Contacting-Recharge-Support) | 8-hour guaranteed first response, 4 on Custom |
| 11b | Starter onboarding help | Not included as hands-on | Hands-on is Scale | [Pricing](https://getrecharge.com/pricing/) | "Hands-on implementation" is listed under Scale |
| 12a | 60-day trial | Supported | Starter | [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing) | No transaction or processing fees during the trial |
| 12b | $25 or $99 plan | Not available to new stores | n/a | Same | 25-50 plan closed to new stores. No $99 plan in the current list |

## 1. Can billing be 28 and 84 days? Same weekday? Interval units? Prepaid behaviour?

### Takeaway
Yes, as 4 weeks and 12 weeks. The plan builder rejects daily intervals, so "days" plans are the wrong setup. For 84 tablets in one box, the clean model is a standard 12-week subscription on an 84-count variant, not Recharge's Prepaid type. Prepaid is designed for several deliveries from one charge.

### Cited Findings
- The current plan builder guide states "Daily order intervals are not supported". [How to create a Product Subscription Plan](https://support.getrecharge.com/hc/en-us/articles/33352577070999-How-to-create-a-Product-Subscription-Plan)
- The API still accepts `day`, `week` and `month`. Its example creates a 30-day subscription, and values need not match the Plan, though the product needs at least one Plan. [API: Create a subscription](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create)
- Conflict: the legacy guide says frequencies can be daily, weekly or monthly, and caps products at 31 frequencies (search excerpt). [Legacy Subscription Products](https://support.getrecharge.com/hc/en-us/articles/360052425893-Configuring-Legacy-Subscription-Products). This is legacy, so the current builder rule wins for a new store.
- By default the first order processes on checkout day and "future orders" follow on the same day. [How to create a Product Subscription Plan](https://support.getrecharge.com/hc/en-us/articles/33352577070999-How-to-create-a-Product-Subscription-Plan)
- A specific charge day can be set only for weeks or months. Using days with a specific charge day gives an incorrect upcoming date. A checkout on any other day skips the next cycle by default to avoid double billing; support can turn that off. Cut-off windows exist. [Charging on a specific day](https://support.getrecharge.com/hc/en-us/articles/360006293074-Charging-on-a-specific-day-of-the-week-or-month)
- `order_day_of_week` applies only to `week` units; 0 is Monday. [API: Create a subscription](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create)
- Prepaid has "Ship this product every" and "Charge the customer every", and the second "must be a multiple" of the first. The example given is 2 months shipped, charged at 4, 6, 8. [Prepaid](https://support.getrecharge.com/hc/en-us/articles/32581132524055-Offering-prepaid-subscriptions)
- Prepaid price is the standard price times deliveries, then any discount. Later shipments are $0 orders. [Prepaid](https://support.getrecharge.com/hc/en-us/articles/32581132524055-Offering-prepaid-subscriptions)
- Prepaid enhancements require Variant Level Plans, an upgrade inside the merchant portal. [Configuring plans](https://support.getrecharge.com/hc/en-us/articles/13618258115223-Product-Subscription-Plans)
- Prepaid limits: incompatible with swaps, swap and skip offers are hidden in cancel flows, and delay offers do not work. [Cancellation Prevention](https://support.getrecharge.com/hc/en-us/articles/14627290928919-Getting-started-with-Cancellation-Prevention-flows), [Retention strategies](https://support.getrecharge.com/hc/en-us/articles/360008830333-Customer-cancellation-and-retention-strategies)
- Plan discounts can be percent or fixed amount. [How to create a Product Subscription Plan](https://support.getrecharge.com/hc/en-us/articles/33352577070999-How-to-create-a-Product-Subscription-Plan)

### Inferences
- 4 weeks is 28 days, so with no specific charge day set the charge should stay on the checkout weekday. That is arithmetic plus the "same day" default, not a sentence in the docs.
- Do not set a specific weekday unless wanted for operations. It would trigger the skip-cycle behaviour for anyone checking out on another weekday.
- Customer reschedules, delays, and retried charges could move the weekday. Limit date editing in portal settings if this matters.
- Model: 28-count variant at $125 every 4 weeks, 84-count variant at $297 every 12 weeks, both standard plans. ShipBob then sees one normal order per charge, with no $0 orders and no prepaid restrictions.
- Using Prepaid on the 28-count at 3 deliveries would ship three boxes, which is not what LIGHT wants.

### Gaps
- Whether Prepaid accepts charge = ship (a multiple of one) is not stated.
- Whether a failed-then-recovered charge resets the following charge date from the recovery date is not stated. This decides weekday drift after dunning. Ask Recharge.

## 2. One-click skip or delay inside emails without login

### Takeaway
The feature is **Quick Action URLs**, also called Recharge Quick Actions. It needs no password, but the customer enters a 6-digit passcode before the action runs. So it is not one-click. No plan gate is stated, and the docs imply availability once the Klaviyo integration is installed.

### Cited Findings
- Described as "secure, login-free magic links delivered via email and Klaviyo SMS", "automatically enabled once you install the Klaviyo integration". [Quick Action URLs](https://support.getrecharge.com/hc/en-us/articles/360052553513-Recharge-Quick-Actions)
- "Before completing the action, Recharge authenticates that the customer is the account owner using a 6-digit passcode." US and Canada by email or SMS, others by email. [Quick Action URLs](https://support.getrecharge.com/hc/en-us/articles/360052553513-Recharge-Quick-Actions)
- Actions: view portal, ship now, skip next, delay next, add one-time product, swap, apply discount, reactivate (with variants), add subscription. Same article.
- Skip, delay and ship now work in flows only, not campaigns. Skip and ship now trigger on Subscription started or Order upcoming. Delay triggers on Order upcoming. Same article.
- Delay takes `count` and `interval` of DAYS or MONTHS. Skip accepts `&all_in_order=1`. Portal settings must allow store owner and customer to do the action. Same article.
- Prepaid: can update next charge date, not shipment date. Only existing subscribers can use them. Klaviyo preview breaks these links and can give a 404. Same article.
- `rc_customer_hash` is what Quick Action URLs use. [Custom properties](https://support.getrecharge.com/hc/en-us/articles/19455777058583-Using-Recharge-custom-properties-in-Klaviyo-for-segmentation-and-campaigns)
- `customer_portal_link` is a tokenized link with "no verification", expiring after 24 hours, then routing to passwordless login. Compatible with the Affinity theme. [Metrics](https://support.getrecharge.com/hc/en-us/articles/9828306941207-Using-Recharge-metrics-to-trigger-Klaviyo-flows)
- **Passwordless login** is a separate feature: 4-digit code, valid four minutes, email and/or SMS. Marked included on all tiers. [Passwordless login](https://support.getrecharge.com/hc/en-us/articles/8537122240023-Passwordless-login-for-the-customer-portal), [Pricing](https://getrecharge.com/pricing/)
- The 4-digit and 6-digit codes are documented in separate articles and are different steps.

### Inferences
- In a 3-day-before reminder, `customer_portal_link` gets the customer into the portal with no code for 24 hours, and they then tap skip. That is two clicks and no code, which beats the Quick Action's passcode.
- A true one-click skip needs a small signed-link endpoint on Vercel calling the Admin API skip endpoint. This is LIGHT's own security decision and code, not a Recharge feature.

### Gaps
- No article states a way to disable the Quick Action passcode.
- Neither Quick Action article nor the pricing page names a tier for Quick Actions.

## 3. Klaviyo events and profile properties

### Takeaway
Coverage is strong for upcoming billing, order placed and cancel with reason. Skip has no documented metric. Payment failure appears only in a gifting article, so test it in a live account. No plan gate on the integration is stated.

### Cited Findings
Events listed in [Using Recharge metrics](https://support.getrecharge.com/hc/en-us/articles/9828306941207-Using-Recharge-metrics-to-trigger-Klaviyo-flows):
- Subscription: Subscription started, Subscription cancelled, Subscription expired (only after two or more charges), Recharge subscription reactivated, Subscription paused, Subscription SKU swapped, Subscription next charge date changed, Subscription frequency changed, One-time product added, One-time product deleted.
- Order: Order upcoming, Order upcoming (prepaid), Order placed successfully.
- Gifting: Gift purchased, Gift redeemed, Gift unclaimed.
- Bundle: Bundle selection created, Bundle selection updated.
- Rewards: Credit adjustment created, Membership started, Membership expired, Membership cancelled, Recharge membership reactivated, Member pricing removed from subscription.
- Experiences: Flow triggered on Recharge, sent from a Klaviyo node inside a flow. Up to four custom properties per node, prefixed `rc_flow_`.

Key event properties, same article:
- Subscription: `next_charge_scheduled_at`, `order_interval_days`, `charge_interval_frequency`, `order_upcoming_number`, `price`, `product_title`, `quantity`, `sku`, `subscription_id`, `customer_portal_link`, `external_variant_id`, `purchase_item_type`.
- Order: `scheduled_at`, `charge_id`, `line_items`, `line_item_first`, `total_price`, `subtotal_price`, `total_discounts`, `total_tax`, `shipping_address`, `shopify_order_id`, `shopify_order_number`, `transaction_id`, `type`, `status`, `order_upcoming_number`, `customer_subscription_related_streak_count`, `customer_portal_link`.
- `cancellation_reason` is shown only as a syntax example, `{{ event.cancellation_reason }}`, and is missing from the listed property table.
- `order_upcoming_number` includes the checkout order. Upcoming tax is an estimate or 0.00 on SCI, and `sub_total` is recommended.

Profile properties, from [Custom properties](https://support.getrecharge.com/hc/en-us/articles/19455777058583-Using-Recharge-custom-properties-in-Klaviyo-for-segmentation-and-campaigns):
- Status: `rc_active_subscriber`, `rc_active_subscription_count`, `rc_cancelled_subscription_count`, `rc_customer_id`, `rc_external_customer_id`, `rc_customer_hash`.
- Dates and counts: `rc_first_charge_processed_at`, `rc_next_charge_date`, `rc_all_next_charge_dates`, `rc_customer_charge_count`, `rc_queued_charge_count`, `rc_active_subscriptions_charge_count`, `rc_cancelled_subscriptions_charge_count`.
- Products: `rc_active_products`, `rc_cancelled_products`, `rc_expired_products`, `rc_active_SKU`, `rc_cancelled_SKU`, `rc_expired_SKU`, `rc_active_subscription_variant_ids`, `rc_cancelled_subscription_variant_ids`, `rc_active_subscriptions_product_title_frequency`, `rc_active_subscriptions_product_SKU_frequency`.
- Objects, limited or no segmentation: `rc_all_subscriptions`, `rc_queued_charges`.
- Other: `rc_credit_total_available_balance`, `rc_active_bundles_contents_product_SKU`, `rc_active_bundles_contents_product_title`, `rc_campaign_token`, `rc_active_program`, `rc_referral_link`.

Other facts:
- Upcoming timing is adjustable for the normal metric in merchant portal settings. The prepaid metric requires contacting support. [Metrics](https://support.getrecharge.com/hc/en-us/articles/9828306941207-Using-Recharge-metrics-to-trigger-Klaviyo-flows)
- Conflict: upcoming events reach Klaviyo "between 1-4 PM ET" per [Metrics](https://support.getrecharge.com/hc/en-us/articles/9828306941207-Using-Recharge-metrics-to-trigger-Klaviyo-flows), "1-2 PM ET" per [Pre-built flows](https://support.getrecharge.com/hc/en-us/articles/25276191673751-How-to-use-Recharge-pre-built-flows-in-Klaviyo).
- Pre-built Klaviyo flows: New Subscriber Welcome, Upcoming Order Reminder, Subscriber Win Back. Same pre-built flows article.
- Failure: "Charge processing failed on ReCharge" with `error_type` filter, example `INSUFFICIENT_CREDIT_BALANCE`. [Gifting notifications](https://support.getrecharge.com/hc/en-us/articles/18899537294999-Sending-gifting-notifications-with-Klaviyo)
- `subscription/skipped`, `charge/failed` and `charge/max_retries_reached` webhooks exist. [Webhooks](https://developer.rechargepayments.com/2021-11/webhooks_endpoints)
- On SCI, order confirmation and fulfilment notifications are controlled by Shopify. Recharge controls activation, cancellation, recurring charge confirmation, upcoming charge, card declined, account access. [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility)
- Klaviyo is listed as supported by Recharge for Shopify merchants. [Supported apps](https://support.getrecharge.com/hc/en-us/articles/10124614718487-Supported-apps-and-integrations)
- The metric must have occurred once after install before it can be used as a trigger (search excerpt). [Manual trigger guide](https://support.getrecharge.com/hc/en-us/articles/9841485694359-How-to-manually-trigger-Recharge-metrics-in-Klaviyo)

### Inferences
- The AI email agent can skip-handle through `subscription/skipped` webhook into a Klaviyo event posted by LIGHT's own endpoint. Same pattern works for `charge/failed` if the native metric proves incomplete.
- A 4 PM ET arrival is fine for a daily reminder but rules out early-morning sends without a Klaviyo delay.

### Gaps
- Full property list for "Charge processing failed" is not published.
- Whether Failed Payment Recovery can hand notifications to Klaviyo through a Klaviyo node is not confirmed in what I read. The [Using Klaviyo with Flows](https://support.getrecharge.com/hc/en-us/articles/18232805227159-Using-Klaviyo-with-Flows) article was not opened.
- The "Property availability per metric" tables are collapsed and were not extracted.
- No document names a tier for the Klaviyo integration.

## 4. API access per plan, webhooks, AI agents, MCP

### Takeaway
Admin REST API and tokens are on Starter. Only the JS SDK and Storefront API are Scale and up. An agent can operate subscriptions server-side through the Admin API. Recharge's own MCP is read-only analytics.

### Cited Findings
- "Robust and flexible API" is marked included on Starter, Scale and Custom. "Javascript SDK & Storefront API access" is not included on Starter. [Pricing](https://getrecharge.com/pricing/)
- "JS SDK and the Storefront API are only available for merchants on the Scale, Plus, or Custom pricing plans." The Admin API "supports nearly every function". [Recharge API](https://support.getrecharge.com/hc/en-us/articles/360008829993-Recharge-API)
- Admin tokens are created at Tools & apps, API tokens, with No access, Read, or Read and Write per scope. Only store owners by default; API ToS must be accepted by the store owner. Same article.
- Conflict on rate limits: [Recharge API](https://support.getrecharge.com/hc/en-us/articles/360008829993-Recharge-API) says 2 calls/sec with a 40 bucket, and 4 calls/sec with 80 on Scale and above. [API rate limits](https://docs.getrecharge.com/docs/api-rate-limits) lists one standard 2/40 and says every plan can request an increase. "Configurable rate limits" is not included on Starter by the pricing list.
- API reference tags some areas "Plus plan": Bundle Selections, Checkouts, Credits, and per a fetch summary Process a charge and Capture. [API reference](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create). Plus is now a legacy plan name, so the mapping to Starter or Scale is unclear.
- Webhook topics include charge, order, customer and subscription events, with no plan gate in the part read. [Webhooks](https://developer.rechargepayments.com/2021-11/webhooks_endpoints)
- Recharge Analytics MCP: Early Adopter, aggregate metrics only, read-only, Claude and ChatGPT supported. "Cannot make changes". [Analytics MCP](https://support.getrecharge.com/hc/en-us/articles/43339934359319-Recharge-Analytics-MCP-Early-Adopter-Program)
- Remi: dashboard AI. Row marked included on all tiers, yet the marketing list places it under Scale. Conflict. [Pricing](https://getrecharge.com/pricing/). Recharge's blog says it is live for every merchant, which is a claim, not proof. [Remi blog](https://getrecharge.com/blog/remi-ai-assistant/)
- Concierge SMS is subscriber-facing AI, not an operator API. [Concierge SMS](https://support.getrecharge.com/hc/en-us/articles/31411483441815-Concierge-SMS-Powered-by-AI)
- Third-party MCP servers exist, such as [this community one](https://lobehub.com/en/mcp/jjj-mo3-recharge_mcp). Not official and not evaluated.

### Inferences
- An agent on an Admin token can list, update, skip, swap and create subscriptions on Starter. It should run server-side with scoped tokens. Writing a thin LIGHT-owned tool layer is safer than a third-party MCP.
- Starter's 2 calls/sec is enough at launch volume.

### Gaps
- Recharge API Terms of Service were not read. I cannot say whether they restrict automated agents.
- Whether "Process a charge" works on Starter is unresolved. Test it in the trial or ask Recharge.

## 5. Headless: what truly needs Scale?

### Takeaway
Selling through Shopify's own Storefront API and using the hosted portal do not appear to need Scale, though no Recharge document says so outright. Scale buys Recharge's JS SDK and Storefront API, an SDK-built portal, and a custom portal domain. Cart permalinks do not work with selling plans at all.

### Cited Findings
- Shopify: query selling plan groups, then `cartCreate` with `sellingPlanId`, and the response has a checkout URL. [Manage subscription products](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/products-collections/subscriptions), [CartLineInput](https://shopify.dev/docs/api/storefront/latest/input-objects/CartLineInput)
- Permalinks: "Selling plans don't work with cart permalinks", and the newer `/buy` form does not support them either. [Shopify permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks). Recharge: "Shopify's built-in cart permalinks do not work with Recharge". [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility)
- Recharge warns "Selling plan IDs are not stable and may change at any time", so fetch them dynamically. [Storefront API and JS SDK](https://docs.getrecharge.com/docs/storefront-api-and-js-sdk)
- Plans must have the Storefront widget channel selected, or they do not appear in Shopify. That channel also creates the selling plan group and shipping profile link. [How to create a plan](https://support.getrecharge.com/hc/en-us/articles/33352577070999-How-to-create-a-Product-Subscription-Plan), [Configuring plans](https://support.getrecharge.com/hc/en-us/articles/13618258115223-Product-Subscription-Plans)
- Conflict, likely stale Recharge doc: "Shopify's Online Store is the only sales channel" per [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility), but Shopify lists "custom storefront sales channels" as supported. [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations). The Recharge page also describes August 2025 in future tense, so it has not been fully updated.
- Same staleness on draft orders: Recharge says incompatible, Shopify now says they can hold subscriptions with an invoice or checkout link.
- Hosted portal access: storefront account login, tokenized magic link expiring in 24 hours, or passwordless code. [Accessing the portal](https://support.getrecharge.com/hc/en-us/articles/360008829553-Accessing-the-customer-portal)
- Admin can copy per-customer portal links from the customer record. Same article.
- Custom portal domain: Scale, Plus or Custom, with location "Hosted by Recharge". [Custom domain](https://support.getrecharge.com/hc/en-us/articles/4406123659927-Setting-up-a-custom-customer-portal-domain)
- SDK passwordless for custom portals: Scale, Plus, Custom. [Custom portal passwordless](https://docs.getrecharge.com/docs/using-passwordless-login-for-custom-customer-portals). Constraints reported: "Require Login" off, legacy customer accounts (search excerpt). [Auth docs](https://storefront.getrecharge.com/client/docs/methods/api/auth/)
- Docs have a guide on using the API to build a custom portal. Title listed under [docs.getrecharge.com navigation](https://docs.getrecharge.com/docs/using-passwordless-login-for-custom-customer-portals); not read in full.

### Inferences
- Truly needs Scale: Recharge JS SDK, Recharge Storefront API, custom portal domain, higher default rate limit, Bundles.
- Does not need Scale: Shopify Storefront API selling plans, Shopify checkout, hosted portal with magic link, Admin API from a Vercel backend.
- A server-side custom portal through the Admin API may be possible on Starter, since the gate is on browser-token access. The docs do not state this.
- On Starter, customers will see the portal on a non-branded URL, not lighthealth.co. Which hostname, given lighthealth.co points to Vercel and not Shopify, should be tested.

### Gaps
- No Recharge document states "Starter can sell headless through Shopify's API". Confirm in writing with Recharge before committing.
- Whether Recharge's design and integration policy or Scope of Support excludes help on headless Starter builds: [Scope of support](https://support.getrecharge.com/hc/en-us/articles/9293292978839-Scope-of-support-for-Recharge-features) not read.
- Interaction of the portal app proxy path `/tools/recurring` with a store whose main domain is on Vercel is not documented.
- Whether portal login works with Shopify's new customer accounts versus legacy ones on this setup needs a test.

## 6. Post-purchase upsell, upgrade to prepaid, separate coaching subscription, admin creation

### Takeaway
All three flows are documented, with no plan gate stated. Admin or API can attach a coaching subscription to an existing customer. Billing it to their stored card is implied by the docs but never stated outright, so test it.

### Cited Findings
- Post-purchase Cross-sell is marked included on all tiers. It requires enabling Recharge as Shopify's post-purchase page. Shopify adds to the same order and charges each item separately. Order stays on hold until accept, decline, or one hour. [Post-Purchase Cross-Sell](https://support.getrecharge.com/hc/en-us/articles/27446987572119-How-to-build-a-Post-Purchase-Cross-Sell-experience), [Pricing](https://getrecharge.com/pricing/)
- Only one subscription item across checkout and post-purchase, and no bundles (search excerpt of the same article).
- Post-Purchase Upsell Swap: changes future recurring orders, using a $0 Shopify offer product. Recharge updates the subscription in the background, from the first recurring order. Options for rescheduling that date. [Upsell Swap](https://support.getrecharge.com/hc/en-us/articles/40726989374743-How-to-set-up-a-Post-Purchase-Upsell-Swap)
- Checkout Upsell is Shopify Plus only (search excerpt). [Checkout Upsell](https://support.getrecharge.com/hc/en-us/articles/27772057614487-How-to-configure-a-Checkout-Upsell-flow)
- Portal "Show prepaid upsell" switches a regular subscription to prepaid, after upgrading to Variant Level Plans. [Prepaid](https://support.getrecharge.com/hc/en-us/articles/32581132524055-Offering-prepaid-subscriptions)
- Merchant portal: "Add Product" on a customer with a next charge date. "A subscription cannot process until the customer has a payment method on file." [Manually adding a customer](https://support.getrecharge.com/hc/en-us/articles/360008682754-Manually-adding-a-customer-to-Recharge)
- New manual customers on SCI require frictionless payment updates, which require Shopify Payments as primary. Same article, [Frictionless](https://support.getrecharge.com/hc/en-us/articles/31352567607575-How-to-enable-frictionless-payment-method-updates). Conflict: [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility) still lists adding customers manually as incompatible.
- API: `POST /subscriptions` with address, intervals, next charge date, quantity, variant, optional price and plan_id. [API](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create)
- Subscriptions are children of an address, and those on the same address and next charge date merge into one charge (fetch summary of the API reference). [API reference](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create)
- Quick Action "Add subscription": existing address only, price from the plan, passcode applies. [Quick Action URLs](https://support.getrecharge.com/hc/en-us/articles/360052553513-Recharge-Quick-Actions)
- Merchants cannot add a subscription product through Shopify order editing. [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility)
- Digital Subscriptions (entitlements) is in Early Adopter status, on request. It removes skip and reschedule for that product and hides shipping fields. [Digital subscriptions](https://support.getrecharge.com/hc/en-us/articles/36387182339735-Setting-up-digital-subscriptions)

### Inferences
- For a post-purchase 28-day to 84-day upgrade, Upsell Swap fits exactly: 28-count on checkout, swap to 84-count at 12 weeks from the next charge.
- Coaching: Shopify product, non-shipping variant, 12-week plan at $299. Coach uses Add Product, or an agent calls the API, on the customer's existing address. Billing should use the payment method linked to that address.
- If coaching falls on the same date as tablets they merge into one charge. A decline then blocks both. Set different dates on purpose.
- Mark coaching as not requiring shipping so ShipBob ignores it. Test this.
- Keep a record of each customer's consent when a coach adds the $299 plan, since Recharge's docs describe no consent capture for admin-added subscriptions.

### Gaps
- No sentence says explicitly "stored card from an existing Shopify contract is reused for an admin-added subscription" on SCI. Test on the trial with a real card.
- The [Manually process a recurring order immediately](https://support.getrecharge.com/hc/en-us/search?query=Manually+process+a+recurring+order+immediately) article was not read, so immediate first charge for coaching is unverified. Setting next charge date to today is documented in the Add Product steps.
- Whether a coach can be given a limited staff permission for this: [user permissions](https://support.getrecharge.com/hc/en-us/search?query=Managing+Recharge+user+and+account+permissions) not read.

## 7. Cancel flow and click-to-cancel

### Takeaway
Online cancel, reasons, per-reason offers and location-based bypass are documented, and Smart Cancellation Prevention is on Starter. Recharge provides settings and disclaims legal responsibility. A/B testing's tier is contradictory in the docs.

### Cited Findings
- Portal cancel is a setting, default no minimum charges. California special-casing was removed, so merchants control it. [ARL](https://support.getrecharge.com/hc/en-us/articles/6600815298327-Automatic-Renewal-Law-ARL-and-Recharge)
- "You can enable one-click subscription cancellation, allowing customers to bypass the cancellation survey." Same article.
- Search excerpt: under Storefront, Customer portal, Cancellation and retention, "Allow customers to one-click subscription cancellation" with region picker by shipping address, Colorado preselected, bypassing survey and incentives. I could not locate this wording on [Configuring customer portal settings](https://support.getrecharge.com/hc/en-us/articles/38143430119191-Configuring-customer-portal-settings); it may be in [Pause, cancel, or delete](https://support.getrecharge.com/hc/en-us/articles/360008828973-Pause-cancel-or-delete-a-subscription). Verify in the merchant portal.
- Cancellation Prevention: survey, tailored discounts, swaps, delays, gaming prevention default 365 days, AI insights at 50+ reason notes per month, standalone landing page. [Getting started](https://support.getrecharge.com/hc/en-us/articles/14627290928919-Getting-started-with-Cancellation-Prevention-flows)
- Templates: basic, with suggested offers, A/B test, A/B with offers, rewards reminders. [Build a flow](https://support.getrecharge.com/hc/en-us/articles/29189155624855-How-to-build-a-Cancellation-Prevention-flow)
- At least one reason must exist on the survey node; "Other" is recommended if no data is wanted. Location branches by country, state or ZIP. Recharge tells merchants to consult a professional. [Regional laws](https://support.getrecharge.com/hc/en-us/articles/35815927914135-How-to-ensure-the-Cancellation-Prevention-flow-complies-with-regional-laws)
- A flow cannot be edited after activation; duplicate instead. [Flows](https://support.getrecharge.com/hc/en-us/articles/15971350363415-Getting-started-with-Flows)
- Flows availability "depends on your plan and the type of flow". Same article.
- A/B conflict: "A/B testing is a core functionality of all flows" per [A/B testing](https://support.getrecharge.com/hc/en-us/articles/16535346290583-Using-A-B-testing-with-Flows), but pricing lists "Subscriber journey A/B testing" under Scale. [Pricing](https://getrecharge.com/pricing/)
- A custom portal can only link to the cancellation landing page through the SDK, and cannot fully customise the survey. [Getting started](https://support.getrecharge.com/hc/en-us/articles/14627290928919-Getting-started-with-Cancellation-Prevention-flows)
- Legacy retention settings are unavailable to stores created after 2023-10-23. [Retention strategies](https://support.getrecharge.com/hc/en-us/articles/360008830333-Customer-cancellation-and-retention-strategies)

### Inferences
- LIGHT can run offers with a one-click bypass for selected states on Starter. Whether all-US one-click is desired is LIGHT's legal call.

### Gaps
- The docs use general ARL language. I found no feature named after the FTC click-to-cancel rule, and no compliance certification.
- Starter's A/B access needs confirming in the trial.

## 8. Dunning

### Takeaway
Failed Payment Recovery is included on all plans, with automatic retry timing the merchant cannot directly set. Hard declines are excluded and need their own email enabled. No merchant segmentation by payment method is documented.

### Cited Findings
- Retry timing: "Instead of retrying payments on a fixed schedule", adjusts using error type, customer behaviour and cross-merchant history. "You don't need to manually configure retry intervals." [FPR](https://support.getrecharge.com/hc/en-us/articles/21158518425367-How-to-create-a-Failed-Payment-Recovery-strategy)
- If all retries fail, subscriptions cancel with reason "Failed Payment flow max retries". Hard declines do not enter. Same article.
- A strategy cannot be edited after activation. Unique cases go through an Implementation Engineer or Account Executive. Disable third-party dunning first. Same article.
- Notifications escalate in severity, are editable and translatable, transactional only, no marketing content. CTA can go to a payment landing page, the portal page, or a custom URL. Same article.
- A/B testing of FPR emails on subject, content, styling, CTA. Tier not stated. [FPR A/B](https://support.getrecharge.com/hc/en-us/articles/30912124707991-How-to-A-B-test-a-Failed-Payment-Recovery-strategy)
- Standard dunning: retries next day, at 4 PM ET on retry dates. Card declined email first, then at most every 7 days. Example of "every 5 days" retry logic. [Order errors](https://support.getrecharge.com/hc/en-us/articles/22181648082839-Managing-order-errors)
- Full error table with "Retried by FPR" and "Hard decline". For example INSUFFICIENT_FUNDS retried, CARD_EXPIRED retried, FRAUD_SUSPECTED hard decline, AUTHENTICATION_REQUIRED hard decline. Same article.
- Recovery period settings are not editable by merchants. Default reported as 120 days, 180 with card update (search excerpt; the numbers did not appear in the text I read). Same article.
- If a card is updated, the attempt count resets, retry is next day, and subscriptions cancelled for max retries are reactivated. Same article.
- Expired cards are retried on Shopify charges. Same article.
- A customer's Shop Pay card update is done through an emailed link from Shopify. [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility)
- Frictionless updates in the portal require Shopify Payments as primary. Otherwise "Send update email". [Frictionless](https://support.getrecharge.com/hc/en-us/articles/31352567607575-How-to-enable-frictionless-payment-method-updates), [Updating payment methods](https://support.getrecharge.com/hc/en-us/articles/360008682314-Updating-payment-methods-for-a-customer)
- "Recover up to 88%" is marketing, not evidence. [Pricing](https://getrecharge.com/pricing/)

### Inferences
- If a charge sits in recovery for many days, the next charge date behaviour matters for the 28-day promise and for "second charge inside the Mercury float". Test it.
- A 120-day default is long for a $125 product. Ask support to shorten it if unwanted.

### Gaps
- Published retry count and default schedule: not found. An older webhook reference mentions 8 attempts (search excerpt), which may be outdated.
- Segmentation by Shop Pay, PayPal, or card: docs silent.
- Whether PayPal failures behave differently: only `PAYPAL_ERROR_GENERAL` in the error table.

## 9. Gateways, own checkout, Shopify Payments loss, portability

### Takeaway
On SCI, the gateway list is Shopify's. Recharge has no separate checkout or processor path for a Shopify store. If Shopify Payments is lost, the docs give no plan. Payment methods live with Shopify, not Recharge, and survive uninstall per Shopify.

### Cited Findings
- SCI table: Shopify Payments (Apple Pay, Google Pay, Shop Pay), Stripe (Limited), PayPal Express, Authorize.net, Adyen. [Payment processors](https://support.getrecharge.com/hc/en-us/articles/360008683494-Setting-up-and-managing-Payment-processors)
- "Shopify determines the eligible subscription payment processors". Same article.
- Shopify: third-party subscription apps need Shopify Payments, PayPal Express, Authorize.net, Adyen, or Stripe, subject to region and gateway terms. [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations)
- Authorize.net has PayPal as the only wallet, with no Google Pay or Apple Pay. Third-party fees apply if Shopify Payments is off, as stated for PayPal Express. Adyen requires existing approval. Same page. Stripe is "available only to select merchants" (search excerpt of the same page).
- Braintree on SCI: only "PayPal via Braintree" for BigCommerce. Braintree is not in the SCI table. [Payment processors](https://support.getrecharge.com/hc/en-us/articles/360008683494-Setting-up-and-managing-Payment-processors)
- Shop Pay Installments and BNPL not compatible. Klarna, Mollie, iDEAL/SEPA, Sofort unavailable. [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility)
- Disabling Shop Pay makes subscriptions paid with it fail, and customers must use update flow or checkout again. [Payment processors FAQ](https://support.getrecharge.com/hc/en-us/articles/360008683494-Setting-up-and-managing-Payment-processors)
- Checkouts on Shopify must go through Shopify. Checkout endpoints are only BigCommerce and Custom. [API reference](https://developer.rechargepayments.com/2021-11/subscriptions/subscriptions_create)
- A Custom platform exists in docs, with Recharge-hosted, self-hosted and third-party checkout guides. Listed in [docs navigation](https://docs.getrecharge.com/docs/using-passwordless-login-for-custom-customer-portals). Not read. Pricing and eligibility not established.
- Customer payment info is stored by Shopify; merchants cannot access full card data. [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations)
- Tokens cannot be migrated into Shopify Payments. SCI to SCI subscriptions cannot be moved; customers must go through Shopify checkout to vault. [SCI technical details](https://support.getrecharge.com/hc/en-us/articles/4403505928599-Understanding-Shopify-Checkout-Integration-technical-details-and-requirements)
- Moving between Shopify stores needs a PAN migration through Shopify, requires Shopify Plus, covers Shopify Payments only, and does not move subscriptions. [Store migration](https://support.getrecharge.com/hc/en-us/articles/13470522130455-Migrate-current-customers-from-one-store-to-another-store)
- Leaving Recharge: exports for subscriptions, queued charges, tokens (migrated SCI), payment methods, customers. Billing stops immediately at cancel. Recharge does not notify customers. Migr8 tool for moving to Shopify Subscriptions. [Migrating away](https://support.getrecharge.com/hc/en-us/articles/12394488475671-Migrating-away-from-Recharge)
- Shopify: uninstalling a subscriptions app deletes its data after 48 hours, excluding subscription contracts and customer payment information. [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations)

### Inferences
- Staying inside one Shopify store, moving from Recharge to another selling-plan app should keep the Shopify vault. That is what makes leaving feasible.
- Loss of Shopify Payments is a real structural risk for a GLP-1-adjacent supplement. Fallback gateways within Shopify would be Authorize.net or PayPal Express. Whether existing Shopify Payments vaulted cards work on a new gateway is unaddressed by Recharge. Assume not until Shopify confirms.
- High-risk gateways are out unless on Shopify's five.

### Gaps
- Effect of Shopify Payments termination on recurring charges: docs silent, both Recharge pages read.
- [Cancelling your Recharge account](https://support.getrecharge.com/hc/en-us/articles/360008682814-Cancelling-your-Recharge-account) was sign-in gated when opened.

## 10. SMS, analytics, rewards, bundles, gifts, tagging, Flow, affiliates, price lock, discounts

### Takeaway
Starter covers analytics, tagging, order discounts and price retention by default. SMS is a paid add-on or Scale. Loyalty is an add-on with no public price. Bundles and tiered discounts are Scale.

### Cited Findings
- SMS: Concierge SMS is included by default with Scale and Plus, optional paid add-on for Custom and Starter. [Concierge SMS](https://support.getrecharge.com/hc/en-us/articles/31411483441815-Concierge-SMS-Powered-by-AI). Conflict: the pricing page marks Concierge SMS as Scale and Custom with +$0.03 US and Canada, +$0.06 international per segment. [Pricing](https://getrecharge.com/pricing/)
- Concierge allows skips even if portal skip is disabled, and treats cancel-order requests as delays. Same SMS article.
- Quick Actions can run through Klaviyo SMS instead. [Quick Action URLs](https://support.getrecharge.com/hc/en-us/articles/360052553513-Recharge-Quick-Actions)
- Analytics rows on all tiers except Rewards and Referrals performance. "Cohort performance" named as a data category. [Pricing](https://getrecharge.com/pricing/), [Analytics MCP](https://support.getrecharge.com/hc/en-us/articles/43339934359319-Recharge-Analytics-MCP-Early-Adopter-Program). Cohort dashboard description from [Subscribers dashboards](https://support.getrecharge.com/hc/en-us/articles/360033927734-Subscribers-dashboards-overview) (search excerpt).
- Loyalty (credits, tiers, referrals) is an add-on and separate invoice line. [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing)
- Rewards: credits as fixed cash or percent cash back, free gifts, subscription discounts, milestones. "Access to Rewards depends on your plan." [Rewards](https://support.getrecharge.com/hc/en-us/articles/22109154860311-Getting-started-with-Rewards)
- Bundles: not on Starter. Shopify Bundles are not supported at all. [Pricing](https://getrecharge.com/pricing/), [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility)
- Surprise and delight: not on Starter. Gift subscriptions exist, tier not stated. Same two sources.
- Order tags: Subscription, Subscription First Order, Subscription Recurring Order, Prepaid. Customer tags Active Subscriber, Inactive Subscriber, Subscription card declined. May lag 30+ minutes. Recharge says customer tags are unreliable, and suggests Flow or API. [Tags](https://support.getrecharge.com/hc/en-us/articles/360008829873-Using-Shopify-order-and-customer-tags)
- Flow: "Subscription contract created" trigger can add order tags. Identifying recurring orders through Order created and app name is an unsupported custom setup. [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility), [Flow guide](https://docs.getrecharge.com/docs/using-shopify-flow-to-identify-subscription-products) (search excerpt)
- Social Snowball: documented Recharge integration, new commission each renewal, different first and recurring values, discount folder set to Both with recurring option. [Social Snowball](https://help.socialsnowball.io/en/articles/10421734-integrating-social-snowball-with-recharge-to-create-recurring-commissions). Vendor doc dated 2025-01-29. Recharge's list names Refersion, LeadDyno and others in the affiliate section; Social Snowball is not in it. [Supported apps](https://support.getrecharge.com/hc/en-us/articles/10124614718487-Supported-apps-and-integrations)
- Price: Shopify price changes leave existing subscribers on old price, and bulk tools update them (search excerpt). [Changing prices](https://support.getrecharge.com/hc/en-us/articles/360008681974-Changing-the-price-of-subscription-products). Plan edits apply only to new subscriptions. [Configuring plans](https://support.getrecharge.com/hc/en-us/articles/13618258115223-Product-Subscription-Plans)
- Discounts: fixed, percent, free shipping. Shopify combined discounts apply at checkout, not recurring. Automatic and Buy X Get Y not supported per Recharge. [SCI compatibility](https://support.getrecharge.com/hc/en-us/articles/1500001312181-Shopify-Checkout-Integration-feature-compatibility). Possible staleness: Shopify's page says automatic discounts can apply to subscription orders. [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations)
- Tiered discounts: Scale. [Pricing](https://getrecharge.com/pricing/)

### Inferences
- Social Snowball's method depends on Shopify discount settings for recurring orders. If LIGHT uses referral links without discount codes, test attribution on renewal orders.
- ShipBob reads Shopify orders, so recurring orders arrive like any other. The tag lag only matters if ShipBob rules key on tags. Prefer variant or SKU rules.

### Gaps
- Spend-based rewards: "Rewards" milestones are documented at high level. A trigger on cumulative dollars was not confirmed.
- Add-on price for Loyalty and for Starter SMS: not published in what I read.
- A ShipBob-specific Recharge statement: the truncated portion of the supported-apps page was not read. Social Snowball absence applies to the affiliate section, which I read in full.
- No named "price lock" feature.

## 11. Support

### Takeaway
Starter and Scale share the same documented support level: 24/7 in-app bot and email intake, live agents on weekdays, 8-hour guaranteed first response. Custom gets 4 hours and video. Hands-on onboarding sits on Scale.

### Cited Findings
- Advantage, all plans: Help Center, chat, email, 24/7, guaranteed initial response within 8 hours. Enhanced, Custom: 4 hours plus video callback. [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing)
- Live agent 6 AM to 6 PM PST, Monday to Friday, excluding US holidays. Live agent "primarily for context gathering", resolutions by email. [Contacting support](https://support.getrecharge.com/hc/en-us/articles/360008830153-Contacting-Recharge-Support)
- Conflict: an earlier fetch of the pricing page reported three levels (8 hours, 6 hours, video within 4 hours), with footnote "Not applicable with Shopify Checkout Integration", and business hours. The live DOM text shows "Within 8 hours" and the same footnote, but I could not map the 6-hour value in that pass. [Pricing](https://getrecharge.com/pricing/). The support articles do not mention a 6-hour tier.
- Hands-on implementation and end-to-end migration support: Scale. Custom: dedicated priority technical support, architecture review. [Pricing](https://getrecharge.com/pricing/)
- Public Slack channel for API questions. [Recharge API](https://support.getrecharge.com/hc/en-us/articles/360008829993-Recharge-API)
- Recharge recommends a Klaviyo Recharge partner for customisations. [Custom properties](https://support.getrecharge.com/hc/en-us/articles/19455777058583-Using-Recharge-custom-properties-in-Klaviyo-for-segmentation-and-campaigns)

### Inferences
- A Starter merchant should expect self-serve setup plus ticket support. A headless Starter build is on LIGHT.

### Gaps
- Whether the footnote "Not applicable with Shopify Checkout Integration" applies to the 24/7 row or a different row is ambiguous on the page. The support articles do not repeat it.
- Whether Scale gets a CSM is not stated on the pages read. Billing says "if you have one".

## 12. Trial, fees, other charges, older plans

### Takeaway
Starter: $149 per month plus 1.50% + 20c, month to month, 60-day free trial with no transaction fees. Fees apply to total processed amount, including shipping, taxes and refunded orders. Old cheap plans are closed to new stores.

### Cited Findings
- Starter $149 + 1.50% + 20c, Scale $499 + 1.25% + 20c, Custom by contract. Applies to installs on or after 2026-11-02. [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing)
- Trial: "During the trial, there are no transaction or processing fees." Begins at install, starts only once, including if reinstalled. At day 60, non-dismissible prompt, and only the store owner can accept to keep processing. Same article.
- Payment processor fees are separate; Shopify may also charge. Same article.
- Transaction fees: "including shipping, taxes, and refunded orders". Refunded orders still incur the fee. Same article.
- Transaction fees cover one-time purchases under mixed charges. Same article.
- Billing runs through Shopify's invoice on SCI. Multiple usage fees can appear on one invoice due to monthly versus rolling 30-day cycles. Same article. The App Store listing says "External charges may be billed by Recharge separately from your Shopify invoice" and "Recurring and usage-based charges are billed every 30 days". [App Store listing](https://apps.shopify.com/subscription-payments). Mild conflict.
- Add-ons: Loyalty separate line, free trial once per add-on. SMS per segment. [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing), [Pricing](https://getrecharge.com/pricing/)
- SaaS sales tax added in listed states including New York and Texas. [Billing FAQ](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing)
- Scale and Custom run on 12-month terms per [Pricing](https://getrecharge.com/pricing/). Starter upgrades anytime. Scale needs sales form.
- 25-50 plan: closed to new stores, moves to Starter at 50 lifetime customers. Plus: closed to new merchants. [Billing](https://support.getrecharge.com/hc/en-us/articles/360008682914-Recharge-billing-and-pricing)
- Conflict: Search index copies still showed Starter $99 with 1.49% + 19c or 1.25% + 19c, from a cached version of the pricing and billing pages. Live pages on 2026-11-06 show $149. Treat $99 as dead.
- Shopify third-party transaction fees apply if Shopify Payments is off, per [Shopify considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations).

### Inferences
- Effective Recharge take on a $125 charge is $2.08, or 1.66%, and on $297 is $4.66, or 1.57%, before tax and shipping are added to the base. On $299 coaching, $4.69. Calculated from the listed rates.
- Scale breaks even with Starter only at about $140,000 per month in processed volume: the $350 fee gap divided by the 0.25 point difference. Calculated from the listed rates, ignoring the 12-month term.

### Gaps
- No overage or API usage fee was found. This is absence in the pages read, not a confirmed "no fee".
- Loyalty add-on price and Starter SMS add-on price: not found.
- Scale trial: the App Store and pricing page list a trial only on Starter. Whether Scale can get one is not stated.

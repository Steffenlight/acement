# Loop Subscriptions (loopwork.co): features per plan against LIGHT's requirements

Checked 2026-11-06. Sources: raw HTML of loopwork.co/pricing, the Shopify App Store listing, all 267 help.loopwork.co articles in its sitemap (keyword searched, key ones read in full), the developer.loopwork.co reference, and updates.loopwork.co. learn.loopwork.co has been replaced by help.loopwork.co, per [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs). Loop Returns (loopreturns.com) is a different company and is not used here.

Status terms: Supported / Partly / Not supported / Docs silent. Anything labelled "Inference" is my reasoning and not a Loop statement.

Plan shorthand: Free (50 active subs), Starter ($99 + 1.0%), Pro ($399 + 0.75%), Ent (custom, negotiable fee). The pricing comparison table has no Free column, so Free status comes from the App Store and General FAQs feature lists.

## Requirement-by-requirement table

### Takeaway
LIGHT's core billing fits on Starter, as long as the 84-day plan is a standard subscription and not Loop's "prepaid" type. The AI-agent, upgrade, post-purchase and advanced dunning requirements all need Pro. Free does not fit, because Klaviyo, quick actions, checkout links and dunning are not in it.

### Cited Findings

| # | Requirement | Status | Lowest plan | Paraphrase | Source |
|---|---|---|---|---|---|
| 1 | Billing every 28 days | Supported | Starter ("Recurring subscriptions"); Free not itemised | Delivery frequency can be set in days, weeks or months | [Selling plans](https://help.loopwork.co/en/articles/12674241-selling-plans) |
| 2 | Billing every 84 days, one shipment | Supported as a standard plan (Inference on the set-up) | Starter | Standard plan: payment and delivery on the same cycle | [Standard subscription](https://help.loopwork.co/en/articles/12731191-standard-subscription) |
| 3 | Loop "prepaid" type | Supported, but not needed by LIGHT | Pro | Starter "Not included", Pro "Included" | [Pricing](https://www.loopwork.co/pricing) |
| 4 | Same weekday guarantee | Partly | Pro for "Specific billing days" (a FAQ suggests otherwise) | Anchor day supports weekday; no statement for plain interval plans | [Anchor day billing](https://help.loopwork.co/en/articles/12716835-anchor-day-billing) |
| 5 | Skip/delay links in email without login | Supported | Starter | "Quick actions", described as magic links | [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions) |
| 6 | Klaviyo events and properties | Supported | Starter | Integration on Starter and Pro; event list below | [Klaviyo](https://help.loopwork.co/en/articles/12733266-klaviyo) |
| 7 | Admin API | Supported | Pro | Table: Starter no, Pro yes, Ent yes; tokens for Pro users | [Pricing](https://www.loopwork.co/pricing); [Tokens](https://developer.loopwork.co/reference/generate-admin-api-tokens) |
| 8 | Storefront API | Supported | Pro | Listed under Pro; no row in the pricing table | [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs) |
| 9 | Webhooks | Supported | Pro; "state snapshots" variant Ent | Pro feature list includes webhooks | [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs); [Pricing](https://www.loopwork.co/pricing) |
| 10 | AI agent operating subscriptions | Partly | Pro (API) | API can write; Loop's MCP server is read-focused | [Admin API overview](https://developer.loopwork.co/reference/overview-1); [MCP](https://help.loopwork.co/en/articles/16148032-mcp-connect-loop-to-ai-assistants) |
| 11 | Selling plans via Shopify Storefront API / cart permalink | Docs silent | n/a | No Loop article covers either; Loop's own checkout links exist | [Checkout links](https://help.loopwork.co/en/articles/12731499-checkout-links) |
| 12 | Hosted portal from a custom front end | Partly | Free has a portal; branded Starter; iframe needs Pro (Inference from Admin API need) | Portal links use a store-domain path; iframe needs Admin API and whitelisting | [Klaviyo use cases](https://help.loopwork.co/en/articles/12733587-popular-use-cases-in-klaviyo); [Iframe guide](https://developer.loopwork.co/docs/embedding-the-loop-customer-portal-via-iframe) |
| 13 | Headless portal | Supported | Pro | Built on Storefront API or Admin API | [Headless guide](https://developer.loopwork.co/docs/building-headless-customer-portal) |
| 14 | Post-purchase upsell | Supported | Pro | "Available exclusively on the Loop Pro plan" | [Post-purchase overview](https://help.loopwork.co/en/articles/17171141-post-purchase-offers-overview) |
| 15 | One-click 28-day to 84-day upgrade | Supported only if 84-day is a standard plan | Pro | Upgrade types include frequency change; prepaid not supported | [Upgrades](https://help.loopwork.co/en/articles/12703349-upgrades-overview) |
| 16 | Admin adds coaching plan to existing customer on stored card | Supported with conditions | Plan docs silent (manual); Pro (API) | Needs earlier subscription and valid saved payment method | [Create manually](https://help.loopwork.co/en/articles/12729430-create-subscriptions-manually) |
| 17 | Online cancel flow, reasons, offers | Supported | General profile "every plan"; personalized Pro | Offer can target a reason | [Profiles](https://help.loopwork.co/en/articles/17169537-cancellation-profiles); [Retain FAQs](https://help.loopwork.co/en/articles/12858144-retain-faqs) |
| 18 | Cancel flow A/B tests | Supported | Pro | Starter not included | [Pricing](https://www.loopwork.co/pricing) |
| 19 | Click-to-cancel settings | Supported, plan docs silent | Not stated | "Cancellation compliance" preferences | [US ARL](https://help.loopwork.co/en/articles/12708349-united-states-automatic-renewal-laws-requirements-loop-compliance) |
| 20 | Configurable dunning | Supported | Starter | Number of retries, gap, notifications, final action | [Retries](https://help.loopwork.co/en/articles/12711171-recovery-via-retries) |
| 21 | Dunning by failure type and wallet | Supported | Pro | Advanced strategies with failure reason and payment method conditions | [Playbook](https://help.loopwork.co/en/articles/17731801-payment-recovery-strategies-playbook) |
| 22 | Backup card, hard-decline handling | Supported | Pro | Starter not included | [Pricing](https://www.loopwork.co/pricing) |
| 23 | Shopify Payments, Stripe, Authorize.net, PayPal Express | Supported | All (gateway follows Shopify) | Listed as subscription-supported | [Payment migration](https://help.loopwork.co/en/articles/12742688-payment-migration) |
| 24 | NMI | Not supported | n/a | Not approved by Shopify for subscriptions | [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs) |
| 25 | SMS | Partly | Klaviyo Starter; Postscript/Attentive Pro | Through partners; no two-way commands | [Pricing](https://www.loopwork.co/pricing); [Cancel subscription](https://help.loopwork.co/en/articles/12709699-cancel-subscription) |
| 26 | Cohort analytics | Supported, plan docs silent | Not stated | Up to 36 months | [Cohorts](https://help.loopwork.co/en/articles/12741718-cohort-analytics) |
| 27 | Spend-based rewards | Supported | Pro for Flows; Loyalty plan docs silent | Flow on $ spent; loyalty milestone on total spent | [Retain FAQs](https://help.loopwork.co/en/articles/12858144-retain-faqs); [Loyalty](https://help.loopwork.co/en/articles/15477016-getting-started-with-loop-loyalty) |
| 28 | Bundles | Supported | Starter | Not on prepaid | [Pricing](https://www.loopwork.co/pricing); [Prepaid](https://help.loopwork.co/en/articles/12731270-prepaid-subscription) |
| 29 | Gifts | Conflict | Starter or Pro | Table says Starter; gift article says Pro plus Shopify Plus | [Pricing](https://www.loopwork.co/pricing); [Gift subscriptions](https://help.loopwork.co/en/articles/12729851-gift-subscriptions) |
| 30 | Order tags | Supported | Starter | Static and dynamic tags | [Tags](https://help.loopwork.co/en/articles/12732642-subscription-tags) |
| 31 | ShipBob | Docs silent | n/a | No help article mentions ShipBob | Keyword search of all 267 articles |
| 32 | Shopify Flow | Partly | Not stated | Listing says "works with"; no trigger list found | [App Store](https://apps.shopify.com/loop-subscriptions); [Manage FAQs](https://help.loopwork.co/en/articles/12858164-manage-subscription-faqs) |
| 33 | Social Snowball | Docs silent | n/a | Not mentioned; UpPromote and ReferralCandy are | [UpPromote](https://help.loopwork.co/en/articles/12745762-uppromote) |
| 34 | Price lock | Docs silent as a named feature | n/a | Price updates are a setting | [Auto-update price](https://help.loopwork.co/en/articles/12732440-auto-update-product-price) |
| 35 | Dynamic discounts | Partly | Selling plan tiers (plan not stated); Flows Pro | Tiered by order count | [Discounts](https://help.loopwork.co/en/articles/12716873-subscription-discounts) |

### Inferences
- Practical plan for LIGHT is Pro, because the AI agent needs the API and the 28-to-84 upgrade needs upgrade profiles. Starter works only if the agent stays inside Klaviyo and upgrades are handled by hand.
- Fee break-even: Pro costs $300 a month more and saves 0.25 points, so it pays for itself at $120,000 a month of processed subscription revenue. Below that, Pro is a feature purchase and not a saving.

### Gaps
- The pricing page says "Show all 70 more features". All rows in the raw HTML were read, but no row covers manual creation, cohorts, loyalty, Storefront API, or compliance settings.

## 1. Billing every 28 and 84 days, weekday, units, prepaid structure

### Takeaway
Yes to both intervals. Set them as 4 weeks and 12 weeks, not 28 and 84 days, because the update-frequency API has no DAY unit. Use a standard selling plan for the $297 option, since Loop's prepaid type is built for one payment covering several deliveries.

### Cited Findings
- Delivery frequency can be set in days, weeks or months, and one plan can hold several frequencies. Billing frequency is a separate setting. Yearly is also mentioned. — [Selling plans](https://help.loopwork.co/en/articles/12674241-selling-plans)
- Create subscription API units: DAY, WEEK, MONTH, YEAR for billing and delivery. — [Create subscription](https://developer.loopwork.co/reference/create-subscription)
- Update frequency API units: WEEK, MONTH, YEAR only, for both billing and delivery policy. — [Update frequency](https://developer.loopwork.co/reference/update-frequency)
- An admin can set a custom frequency on one subscription with "Apply Custom Plan". — [Subscription overview](https://help.loopwork.co/en/articles/12657742-subscription-overview)
- Anchor day: weekly plans can pick a weekday, monthly the 1st to 28th, yearly a date. Not supported for daily deliveries. — [Anchor day billing](https://help.loopwork.co/en/articles/12716835-anchor-day-billing)
- A FAQ says that with a Tuesday anchor and a first order on Tuesday, recurring orders "follow the same weekday pattern", and offers this as a route without upgrading to Pro. — [Manage FAQs](https://help.loopwork.co/en/articles/12858164-manage-subscription-faqs). This conflicts with the pricing table, where "Specific billing days" is not on Starter. — [Pricing](https://www.loopwork.co/pricing)
- A global billing hour can be set. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Prepaid example: "Pay every 3 months, Deliver every month" on a $100 product with a $30 discount gives $270 up front, or $90 per delivery. — [Prepaid](https://help.loopwork.co/en/articles/12731270-prepaid-subscription)
- Prepaid limits: cannot be created manually in portal or admin; plan cannot convert to or from standard; plan editing not supported; no bundles; delivery method fixed after creation; "API Hub currently supports prepaid subscriptions on read endpoints". — [Prepaid](https://help.loopwork.co/en/articles/12731270-prepaid-subscription). The read-only line looks out of date, since an [Adjust prepaid credits](https://developer.loopwork.co/reference/adjust-prepaid-credits) endpoint exists.
- Prepaid is Pro: pricing table and Pro card. — [Pricing](https://www.loopwork.co/pricing); [App Store](https://apps.shopify.com/loop-subscriptions)

### Inferences
- 28 days equals 4 weeks and 84 equals 12, so plain interval billing lands on the same weekday until something moves the date, such as a customer reschedule, a delay, or possibly payment recovery.
- $297 with one 84-tablet shipment is one payment and one delivery per cycle. Modelled as a standard plan, it avoids every prepaid limit above, stays on Starter, and keeps upgrades and API writes available. Use an 84-tablet variant with the "Set price" discount type.

### Gaps
- Docs silent: a prepaid plan where billing interval equals delivery interval.
- Docs silent: whether a payment recovered on a retry shifts the next billing date. This decides whether the weekday survives dunning. Only the "Future order schedule" setting is described, which reschedules upcoming orders that fall inside the retry window. — [Retries](https://help.loopwork.co/en/articles/12711171-recovery-via-retries)
- Docs silent: a 4-week interval combined with a weekday anchor. Examples show only weekly.

## 2. One-click skip and delay links in email without login

### Takeaway
Yes, on Starter and above. The feature is called "Quick actions" (also "magic links"), with "Skip order" and "Delay order" types. The link opens the portal without a login, so it is pre-authenticated, and Loop's own example describes "2 clicks" for a reactivation.

### Cited Findings
- "Quick actions are magic links"; types include Recover failed payments, Reactivate, Upsell/Cross-sell, Resume, Skip order, Delay order, Order now, Upgrade subscription, Swap product, Edit bundle. — [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions)
- Pricing row: "Quick action links: One-click pre-authenticated subscriber actions from Email / SMS", included on Starter, Pro, Ent. — [Pricing](https://www.loopwork.co/pricing)
- Skip order works on the events Upcoming order reminder and Product out of stock; Delay order on Upcoming order reminder. — [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions)
- Loop generates two keys per action, a "Loop notifications key" and a "Klaviyo key"; the Klaviyo key goes in the button URL. Clicking lands on the portal where the order is skipped and a confirmation is shown. — [Skip order quick action](https://help.loopwork.co/en/articles/15289442-skip-order-quick-action)
- A named variable example is `quick_action_update_payment`. — [Klaviyo](https://help.loopwork.co/en/articles/12733266-klaviyo)
- Portal link pattern for Klaviyo uses `$loop_external_customer_id` and `loop_session_token`, at `/a/loop_subscriptions/customer/...`. — [Klaviyo use cases](https://help.loopwork.co/en/articles/12733587-popular-use-cases-in-klaviyo)
- Links exist only on the configured events, so they cannot power a mass email campaign. — [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions). Bulk campaigns are Pro. — [Pricing](https://www.loopwork.co/pricing)
- Upgrade and Swap quick actions do not work on prepaid subscriptions. — [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions)
- Expiry conflict: the Quick actions FAQ says a URL never expires but is single use. — [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions). The portal FAQ says direct access or magic links expire after 48 hours if unclicked, then give a device token active for 30 days. — [Customer portal](https://help.loopwork.co/en/articles/12707618-customer-portal)

### Inferences
- The two expiry statements may describe different link types, but no page says so. An upcoming-order email opened more than 48 hours after send is the case to test.

### Gaps
- Exact Klaviyo variable syntax for the skip key is shown only as a key generated in the admin, so it needs a live account to confirm.

## 3. Klaviyo events and profile properties

### Takeaway
All of LIGHT's named events exist as triggers. The cancel reason is documented on the webhook payload but not in the Klaviyo article.

### Cited Findings
All from [Klaviyo](https://help.loopwork.co/en/articles/12733266-klaviyo) (updated August 27, 2026):
- Events: loop_billing_attempt_failed, loop_billing_attempt_failed_and_last_retry_left, loop_billing_attempt_failed_and_will_be_retried, loop_customer_account_activation, loop_customer_data_sync, loop_flow_completed, loop_gift_subscription_completed, loop_gift_subscription_created, loop_gift_subscription_received, loop_gift_subscription_thanks_sent_to_gifter, loop_gift_subscription_upcoming_order, loop_order_out_of_stock, loop_order_processed, loop_order_skipped, loop_order_unskipped, loop_payment_method_expiring, loop_send_customer_login_link, loop_subscription_cancelled, loop_subscription_delayed, loop_subscription_expired, loop_subscription_lines_changed, loop_subscription_marked_for_cancellation, loop_subscription_paused, loop_subscription_reactivated, loop_subscription_rescheduled, loop_subscription_resumed, loop_subscription_started, loop_upcoming_order.
- Profile properties: $loop_active_subscriber, $loop_active_subscription_count, $loop_cancelled_subscription_count, $loop_customer_id, $loop_expired_subscription_count, $loop_external_customer_id, $loop_first_subscription_acquisition_date, $loop_has_bundle, $loop_last_subscription_order_date, $loop_next_billing_date, $loop_next_billing_date_display, $loop_paused_subscription_count, $loop_processed_order_count, $loop_subscribed_line_item_names, $loop_subscribed_variant_shopify_ids, $loop_subscription_revenue, loop_customer_portal_link, loop_session_token.
- LIGHT mapping: upcoming billing = loop_upcoming_order; recurring order confirmation = loop_order_processed; first order = loop_subscription_started; cancel = loop_subscription_cancelled; payment failure = the three billing_attempt events; skip = loop_order_skipped.
- `retries_left` is in the failed-payment event payload, and Loop advises no Klaviyo delays in dunning flows because Loop controls retry timing.
- subscription/created and order/upcoming retry six times after an initial failure.
- Upcoming notice timing: 1 to 25 days for subscriptions renewing under a year. — [US ARL](https://help.loopwork.co/en/articles/12708349-united-states-automatic-renewal-laws-requirements-loop-compliance)
- `cancellationReason` is in the subscription/cancelled webhook payload. — [subscription/cancelled](https://developer.loopwork.co/reference/subscriptioncancelled). That page's description wrongly says "Triggered when a subscription is resumed", which looks like a docs error.
- Klaviyo dynamic coupon codes do not work on subscription orders. — [Klaviyo use cases](https://help.loopwork.co/en/articles/12733587-popular-use-cases-in-klaviyo)

### Inferences
- An AI agent writing Klaviyo flows can work from these names, but should check real payloads through "Trigger sample events" first.

### Gaps
- Docs silent: whether the Klaviyo cancel event carries the cancel reason. Sample payloads are visible only inside the Loop admin.

## 4. API access per plan, the pricing conflict, agents, webhooks

### Takeaway
Conflict resolved for the Admin API: it is Pro and up. In the raw page HTML, the "Admin REST API" row reads Starter not included, Pro included, Enterprise included. The Enterprise-only rows are "Webhooks with state snapshots" and "Priority API limits". Free and Starter cannot generate tokens.

### Cited Findings
- Table row cells: Admin REST API n / y / y; Webhooks with state snapshots n / n / y; Priority API limits n / n / y; Bundle SDK & API n / y / y. — [Pricing](https://www.loopwork.co/pricing). An automated page summary I ran misread the Admin REST row as Enterprise-only, so check the rendered table if it appears that way to you.
- Pro card lists "API & webhooks access". — [Pricing](https://www.loopwork.co/pricing)
- Pro feature list: "Admin/ Storefront APIs and web-hooks". — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs). Same on [App Store](https://apps.shopify.com/loop-subscriptions).
- "Tokens can be accessed and created by users who have access to Loop's PRO plan." — [Generate tokens](https://developer.loopwork.co/reference/generate-admin-api-tokens) (updated September 17, 2026).
- Dev stores get a free custom Pro plan on a non-transferable dev store. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Rate limit: 50 requests per second per store, with lower isolated pools on heavy list endpoints. — [Admin overview](https://developer.loopwork.co/reference/overview-1)
- Admin API endpoints include create, pause, resume, cancel, reactivate, skip next order, reschedule, place order, add/swap/remove line, update frequency, change plan, discounts, payment method, apply upgrade profile, custom upgrade, cancellation flow logs, billing attempts. — [Developer hub](https://developer.loopwork.co/)
- Limits: cancellation offers, upsell profiles, gift programs and loyalty features are configured in the dashboard, not by API; "A few capabilities require entitlement from the account's success manager". — [Admin overview](https://developer.loopwork.co/reference/overview-1)
- Loop MCP (`https://mcp.loopwork.co/mcp`) is read-focused analytics; its only write tools are submit feedback and switch store. — [MCP](https://help.loopwork.co/en/articles/16148032-mcp-connect-loop-to-ai-assistants). MCP v2 added seven read-only tools for flows, recovery strategies and portal settings. — [Updates](https://updates.loopwork.co/)
- Webhook topics. Subscription: created, paused, updated, cancelled, resumed, reactivated, delayed, rescheduled, expired, inventoryAction, shippingAddressUpdated. Order: upcoming, processed, partiallyProcessed, outOfStock, skipped, unskipped, paymentFailed. Payment method: updateRequested, updated, expiringSoon. Selling plan group: created, updated, deleted, variantsChanged. Flow: completed. Checkout: subscriptionCheckout/success, failed. Gift: giftSubscription/created. — [Webhooks](https://developer.loopwork.co/reference/overview-3)
- Order webhooks carry `isDunning`. — [Changelog](https://developer.loopwork.co/changelog/identify-dunning-status-directly-from-order-and-subscription-webhooks)
- Delivery: 5-second timeout and retries over 48 hours, after which the request is deleted. — [Webhooks article](https://help.loopwork.co/en/articles/12672677-webhooks)

### Inferences
- An AI agent can operate subscriptions on Pro with a scoped Admin token and webhooks. MCP is useful for reading analytics and cannot do this on its own.
- "Webhooks with state snapshots" is Enterprise-only, but Pro docs list webhooks generally. Standard topics on Pro is my reading, and the exact difference is not defined.

### Gaps
- Docs silent: plan gating for MCP. Only a user role with MCP access is required.
- Docs silent: what "state snapshots" means compared with ordinary webhooks. Ask Loop in writing.

## 5. Headless: selling plans, permalinks, portal, login

### Takeaway
Loop documents its portal and subscription APIs for headless, but not the purchase path through Shopify's Storefront API or cart permalinks. LIGHT's Vite front end needs a test. The portal path also needs attention, because lighthealth.co points to Vercel.

### Cited Findings
- "Loop is designed to work inside Shopify"; Admin API "doesn't create them outside Shopify". — [Admin overview](https://developer.loopwork.co/reference/overview-1)
- Checkout links carry selling plan, quantity and discounts, also work for prepaid plans, and require at least Starter. Links lock in the frequencies that exist when created. — [Checkout links](https://help.loopwork.co/en/articles/12731499-checkout-links)
- Keyword search of help articles found no `selling_plan=` permalink guidance. Selling plan storefront endpoints exist in Loop's own API. — [List selling plan groups](https://developer.loopwork.co/reference/list-selling-plan-groups-1)
- Hosted portal link format is on the store domain under `/a/loop_subscriptions/customer/`. — [Klaviyo use cases](https://help.loopwork.co/en/articles/12733587-popular-use-cases-in-klaviyo)
- Iframe embed works for Hydrogen or "a custom frontend of any framework". It needs server-side Admin API access and Loop support whitelisting your domain. — [Iframe guide](https://developer.loopwork.co/docs/embedding-the-loop-customer-portal-via-iframe)
- Headless portal guide covers client-side Storefront API calls and server-side Admin API calls. — [Headless guide](https://developer.loopwork.co/docs/building-headless-customer-portal) (updated November 2025)
- Login options: "Shopify customer account" or "Loop managed login" with an emailed magic link. — [Shopify customer accounts](https://help.loopwork.co/en/articles/12708391-access-subscriptions-on-shopify-customer-accounts)
- The Storefront login-by-Shopify-session endpoint "only works on the Shopify storefront". — [Storefront overview](https://developer.loopwork.co/reference/overview-2)
- Tokens: session 1 day, access 4 days, refresh 30 days. — [Storefront overview](https://developer.loopwork.co/reference/overview-2)

### Inferences
- Loop selling plans behave as Shopify selling plans. Loop notes third-party widgets can display them, and checkout links are described as generated in Shopify. So Shopify's Storefront API and permalinks should work. This comes from Shopify behaviour and is not a Loop statement.
- `/a/loop_subscriptions` is a Shopify app proxy path. With lighthealth.co on Vercel it will not resolve unless portal links use another Shopify domain or Vercel proxies the path. Test this before committing, and whitelist the domain if using the iframe route.

### Gaps
- Docs silent on React/Vite widgets for the product page. Widgets are documented for Shopify themes, with custom builds through selling plan data.

## 6. Post-purchase, upgrade, adding the coaching plan

### Takeaway
All three are possible with limits. Post-purchase and upgrades are Pro. Coaching at 84 days cannot sit on a 28-day contract, so it needs its own subscription, which a coach can create for a customer who already has a saved payment method.

### Cited Findings
- Post-purchase is Pro; offer types are Cross-Sell, Upgrade to Subscription, Subscription Upsell. — [Overview](https://help.loopwork.co/en/articles/17171141-post-purchase-offers-overview)
- Post-purchase limits: prepaid selling plans not supported; not shown for Apple Pay, Google Pay, Amazon Pay, Klarna, Affirm, Afterpay, or non-card first payment; shown for Shop Pay; only one post-purchase app; needs "Delay checkout orders", at least 10 minutes. — [Limitations](https://help.loopwork.co/en/articles/17189906-platform-limitations-edge-cases-best-practices)
- Older conflicting statement: a Loop FAQ surfaced by search said upselling a subscription on a subscription purchase is not possible due to a Shopify limitation. The newer limitations article says Loop supports multiple subscription lines in the same order.
- Upgrade types: SKU; SKU + frequency; Membership; Membership + frequency; Quantity + frequency. Prepaid, gift and in-dunning subscriptions not supported. Frequency-changing types need a single-product subscription. Option to charge immediately on accept. Admin can trigger upgrades manually. — [Upgrades](https://help.loopwork.co/en/articles/12703349-upgrades-overview)
- "Product + frequency upgrade" and "Product upgrade" are Pro. — [Pricing](https://www.loopwork.co/pricing)
- Upgrade quick action exists for email. — [Quick actions](https://help.loopwork.co/en/articles/12713090-quick-actions)
- Quantity + frequency can multiply current quantity, and upgrades can carry tiered discounts. — [Updates](https://updates.loopwork.co/)
- Manual creation: needs earlier online subscription purchase and a valid saved method; admin picks customer, products, billing date, frequency (custom allowed), payment method, and confirms the customer's agreement. — [Create manually](https://help.loopwork.co/en/articles/12729430-create-subscriptions-manually)
- Customers without a prior subscription have no token, so use a checkout link. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- API creation: `paymentMethodId`, billing and delivery policy; `nextBillingDate` must be at least 24 hours ahead. — [Create subscription](https://developer.loopwork.co/reference/create-subscription)
- A product added to an existing subscription follows that contract's frequency. — [Retain FAQs](https://help.loopwork.co/en/articles/12858144-retain-faqs)
- Prepaid cannot be created manually. — [Prepaid](https://help.loopwork.co/en/articles/12731270-prepaid-subscription)

### Inferences
- If a buyer on one-time purchase ever exists without a subscription, the coach must send a checkout link, not create directly.
- Coach flow through API cannot produce a charge within 24 hours from create alone. A follow-up place-order call may do it, but that sequence is undocumented.
- The 28-to-84 switch must be SKU + frequency if 84 tablets is a separate variant, or Quantity + frequency if it is three units of a 28-tablet variant. Either way it requires the standard plan from question 1.

### Gaps
- Docs silent: plan gating of "Create subscription manually".
- Docs silent: a no-shipping coaching product as a subscription from day one. The nearest guidance swaps to a non-physical item after the first order through Flows. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Consent wording for a coach-added plan is a legal question and not covered beyond the admin checkbox.

## 7. Cancel flow and click-to-cancel

### Takeaway
Online self-serve cancel exists with reasons and per-reason offers. A/B tests and segmented profiles are Pro. Loop ships state-based compliance settings, but it is not literally one click, since a final confirmation screen remains.

### Cited Findings
- Portal cancel: Subscription details, cancel button, configured flow. Can be enabled in Retain > Cancellation flows > Configuration. — [Cancel subscription](https://help.loopwork.co/en/articles/12709699-cancel-subscription)
- Customers can think they cancelled after choosing a reason when they have not confirmed. — [Cancel subscription](https://help.loopwork.co/en/articles/12709699-cancel-subscription)
- Steps: benefits page, reasons, offers. A/B tests cover benefits and offers, not reasons. — [A/B experiments](https://help.loopwork.co/en/articles/12959426-a-b-experiments-for-cancellation-flows)
- Offers per reason: yes, under Offer applicability. Benefits page per reason: no, because it shows first. — [Retain FAQs](https://help.loopwork.co/en/articles/12858144-retain-faqs)
- Plan conflict: "General profile is included on every plan"; personalized profiles are Pro only. — [Profiles](https://help.loopwork.co/en/articles/17169537-cancellation-profiles). Yet the pricing table marks "Personalized cancellation flows" as included on Starter. — [Pricing](https://www.loopwork.co/pricing). Free's feature list does not mention cancel flows. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Compliance: "Enable ARL compliant cancellation flow for U.S. customers" with California and Colorado locked on; order is offers, then benefits, then reasons, then direct confirmation. "Make cancellation reasons optional" with New York locked on. Default allows cancel regardless of minimum charges. — [US ARL](https://help.loopwork.co/en/articles/12708349-united-states-automatic-renewal-laws-requirements-loop-compliance)
- Loop notes the FTC rule was vacated, and says the article is not legal advice. — same source
- Loop has no plans to capture express consent at checkout; Shopify controls it. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- API: list reasons, offers, apply offer, cancel. — [Developer hub](https://developer.loopwork.co/)

### Inferences
- The strictest self-serve setup is to enable all US states in the preference, offer only ARL-marked offers, and test the path from a portal link.

### Gaps
- Docs silent: plan gating of the Cancellation compliance preferences.

## 8. Dunning

### Takeaway
Configurable retries on Starter. Pro adds strategies split by failure reason and by payment method, including Shop Pay, Apple Pay and Google Pay. PayPal as a condition is not confirmed.

### Cited Findings
- General recovery: configure retry count, days between, notify or not, and final action (skip, pause, cancel). Loop recommends pause. — [Retries](https://help.loopwork.co/en/articles/12711171-recovery-via-retries)
- Suggested 7 to 10 retries per billing cycle. — [Best practices](https://help.loopwork.co/en/articles/14655237-subscription-retention-best-practices)
- Starter listed as "smart dunning with 15 retries". — [App Store](https://apps.shopify.com/loop-subscriptions)
- Advanced strategies, Pro: failure reasons plus conditions such as payment method, customer tag, order count; 3 to 25 retries; emails per retry; discounts per retry; 7 drafts provided. Soft declines default is 25 retries over 47 days. — [Playbook](https://help.loopwork.co/en/articles/17731801-payment-recovery-strategies-playbook)
- Wallet strategy condition: payment method is Shop Pay, Apple Pay or Google Pay; default 15 retries over 45 days. — [Wallet strategy](https://help.loopwork.co/en/articles/17732185-wallet-based-declines-recovery-strategy)
- Backup card and hard-decline handling are Pro. — [Pricing](https://www.loopwork.co/pricing)
- "Resume subscription" row is not on Starter. — [Pricing](https://www.loopwork.co/pricing). This sits awkwardly with pause as the recommended final action.
- Loop has no network tokenization of its own; card updating comes from the processor and networks. — [Retries](https://help.loopwork.co/en/articles/12711171-recovery-via-retries)
- Recover failed payments quick action can target remaining retries. — [Recover failed payments](https://help.loopwork.co/en/articles/13429876-recover-failed-payments-quick-action)
- Discounts in dunning are configured in Loop. — [Playbook](https://help.loopwork.co/en/articles/17731801-payment-recovery-strategies-playbook)

### Inferences
- A 45-day retry window is longer than LIGHT's 28-day cycle. Retry gaps and "Future order schedule" need deliberate settings so a customer is not charged twice close together.

### Gaps
- Docs silent: default General retry schedule in days.
- Docs silent: a PayPal value in the payment method condition.
- Docs silent: Free plan dunning. It is not in the Free list.

## 9. Gateways, Shopify Payments loss, portability, uninstall

### Takeaway
Loop has no vault and no gateway of its own: it follows Shopify's approved subscription list, so high-risk gateways are out unless Shopify approves them. Losing Shopify Payments stops wallet subscribers, and Loop's docs conflict on what happens to cards. Uninstalling cancels subscriptions.

### Cited Findings
- Supported: Shopify Payments, Stripe, Authorize.net, Braintree, PayPal Express, Adyen (Adyen new subscriptions only, no token migration). — [Payment migration](https://help.loopwork.co/en/articles/12742688-payment-migration). Other lists omit Braintree or Adyen. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs); [Subscription overview](https://help.loopwork.co/en/articles/12657742-subscription-overview)
- Shop Pay, Apple Pay and Google Pay tokens are tied to Shopify Payments. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- PayPal needs Reference Transactions approval. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- NMI not supported; Mollie not allowed; Mercado Pago no recurring as of September 2025. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- If Shopify Payments is disabled, wallet subscriptions stop; they resume if it is reinstated. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Card conflict, three positions. (a) "Shopify does not allow migration of existing card tokens from Shopify Payments to external gateways like Authorize.net", so set Authorize.net as main before downtime. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs). (b) Switching to Authorize.net causes no problem for card payments. — [Secondary method](https://help.loopwork.co/en/articles/12745428-connect-secondary-payment-method-on-shopify-loop). (c) If blocked from Shopify Payments, making another provider primary "should" let subscriptions continue on stored tokens, but ask Shopify. — [Payment migration](https://help.loopwork.co/en/articles/12742688-payment-migration)
- Shopify Payments can never be secondary. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Loop doesn't store or process payments. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Uninstall: active subscriptions stop processing, no more orders, marked cancelled automatically. — [Getting started](https://help.loopwork.co/en/articles/12703816-getting-started-with-loop)
- Selling plans auto-delete in 72 hours after uninstall; data remains if the merchant returns within 72 hours. — [Selling plans](https://help.loopwork.co/en/articles/12674241-selling-plans)
- Leaving: export from Analytics > Reports > Subscription. — [Analytics FAQs](https://help.loopwork.co/en/articles/12858129-analytics-faqs)

### Inferences
- For LIGHT, the token sits in Shopify and not with Loop, so moving to another Shopify-contract app is structurally possible. Export first and do not uninstall before cutover, given the auto-cancel.
- The card conflict is the key business-continuity question for a GLP-1-adjacent supplement. Get the answer from Shopify and Loop in writing before launch.

### Gaps
- No Loop article describes migrating out to another app.
- Docs silent on high-risk gateways by name, beyond following Shopify's list.

## 10. SMS, analytics, rewards, bundles, tags, Flow, affiliates, price lock, discounts

### Takeaway
Most exist. The gaps for LIGHT are that ShipBob and Social Snowball are not mentioned at all, Shopify Flow has no documented trigger list, and price lock is a setting and not a feature.

### Cited Findings
- SMS: no native sender found; partner apps. Klaviyo and Yotpo Email/SMS on Starter; Postscript and Attentive on Pro. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs). No two-way SMS commands; Quick Action links work on Klaviyo, Attentive, Postscript, Omnisend, Recart. — [Cancel subscription](https://help.loopwork.co/en/articles/12709699-cancel-subscription)
- Cohorts: retention and churn up to 36 months, by month and order, by acquisition product. — [Cohorts](https://help.loopwork.co/en/articles/12741718-cohort-analytics). SKU and tag filters added recently. — [Updates](https://updates.loopwork.co/)
- Spend-based: Flows can trigger on "Subscription value" and total specific subscription spent. — [Retain FAQs](https://help.loopwork.co/en/articles/12858144-retain-faqs). Flows are Pro. — [Flows](https://help.loopwork.co/en/articles/12708285-flows)
- Loop Loyalty offers order-based and milestone rewards including total spent. — [Loyalty](https://help.loopwork.co/en/articles/15477016-getting-started-with-loop-loyalty)
- Streaks and reward journeys: Pro. — [Streaks](https://help.loopwork.co/en/articles/12703384-streaks); [Pricing](https://www.loopwork.co/pricing)
- Gifts need Shopify Plus and Pro per the gift article, against "Included" on Starter in the table. — [Gift subscriptions](https://help.loopwork.co/en/articles/12729851-gift-subscriptions); [Pricing](https://www.loopwork.co/pricing)
- Order tags: first and recurring order tags, plus dynamic subscription ID, billing cycle, billing and delivery frequency, custom. 40-character limit. — [Tags](https://help.loopwork.co/en/articles/12732642-subscription-tags)
- Admin API use cases include ERP, OMS and 3PL sync. — [Admin overview](https://developer.loopwork.co/reference/overview-1)
- Shopify Flow: listing names it under "Works with". — [App Store](https://apps.shopify.com/loop-subscriptions). Help docs only mention it in passing, for example a Flow to remove a tag on cancel. — [Manage FAQs](https://help.loopwork.co/en/articles/12858164-manage-subscription-faqs)
- Affiliates: UpPromote documents recurring commission through UpPromote's own guide. — [UpPromote](https://help.loopwork.co/en/articles/12745762-uppromote)
- Price: "Auto-update product prices" setting; article says "Growth plan and above", an old plan name. — [Auto-update](https://help.loopwork.co/en/articles/12732440-auto-update-product-price). Table says Starter. — [Pricing](https://www.loopwork.co/pricing)
- Existing subscribers keep their discount when a selling plan's discount changes. — [Selling plans FAQs](https://help.loopwork.co/en/articles/15562723-selling-plans-faqs)
- Discounts: fixed, percentage, set price; tiered by order number; Flows for custom progressions. — [Discounts](https://help.loopwork.co/en/articles/12716873-subscription-discounts). Volume discounts Pro. — [Pricing](https://www.loopwork.co/pricing)

### Inferences
- ShipBob: recurring orders are Shopify orders, so a Shopify-synced 3PL should receive them with their tags. Loop does not state this. Also check the post-purchase fulfillment hold and "Delay checkout orders" against ShipBob's sync.
- Social Snowball: first orders are Shopify checkouts, so attribution should work. Recurring commission on Loop renewals is unknown, so ask Social Snowball.

### Gaps
- Docs silent: Social Snowball, ShipBob, a named price lock, Loop-specific Flow triggers and actions, Loyalty plan gating, cohort plan gating.

## 11. Support

### Takeaway
No SLA numbers are published. Loop's sources disagree about chat, and a free or Starter merchant should plan for self-serve setup.

### Cited Findings
- Email support "with set SLAs" on all paid plans, no figures. Dedicated CSM and Slack on Pro. Phone and chat on Enterprise. — [Pricing](https://www.loopwork.co/pricing)
- Pricing FAQ on the same page says "Loop offers chat support for all users". Help articles also point to a chat beacon. — [Pricing](https://www.loopwork.co/pricing)
- Pro listed with "24/7 Slack support". — [App Store](https://apps.shopify.com/loop-subscriptions)
- Support team: "24x5 weekday availability", no weekends. Window given as 15:30 Sunday to 01:30 Saturday Pacific. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- White-glove migration on all paid plans; post-migration support, sandbox and tailored onboarding on Enterprise. — [Pricing](https://www.loopwork.co/pricing)
- Demo is offered before install. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)

### Inferences
- The "24/7" Slack claim is broader than the 24x5 hours stated in help docs. Treat 24x5 as the working figure until Loop confirms in writing.

### Gaps
- Docs silent: response times per plan, and any onboarding help for Free or new Starter merchants who are not migrating.

## 12. Free tier

### Takeaway
Free covers 50 active subscriptions with a portal, customer alerts and analytics only. It lacks what LIGHT needs. No Loop page says in plain words that it has no transaction fee, though none is listed.

### Cited Findings
- Free features: 50 subscriptions, mobile portal, customer alerts, growth and revenue analytics. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs); [App Store](https://apps.shopify.com/loop-subscriptions)
- Named Starter-and-up: Klaviyo. — [Klaviyo](https://help.loopwork.co/en/articles/12733266-klaviyo). Checkout links. — [Checkout links](https://help.loopwork.co/en/articles/12731499-checkout-links)
- First listed at Starter: bundles, branded portal with upsell, smart dunning, cancellation flows, auto price and shipping updates, one-click email actions. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs). But "General profile" is said to be on every plan. — [Profiles](https://help.loopwork.co/en/articles/17169537-cancellation-profiles)
- Skip works on Free, with complete skip only. — [Skip order](https://help.loopwork.co/en/articles/12714028-skip-upcoming-order)
- Limit is active subscriptions at one time; test subs count; cancelling frees space. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- At the limit: "You have exceeded the free plan limit of 50 subscriptions. To continue accepting new subscriptions, please upgrade". — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Fee: App Store shows a fee line on Starter and Pro and none on Free. General FAQs describe fees for "Starter and Pro". — [App Store](https://apps.shopify.com/loop-subscriptions); [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs)
- Trial: 14 days on paid plans; no trial when moving between Starter and Pro. — [General FAQs](https://help.loopwork.co/en/articles/12858117-general-faqs). Paid plans are month to month. — [Pricing](https://www.loopwork.co/pricing)
- $0 recurring orders carry $0 fees. — [Manage FAQs](https://help.loopwork.co/en/articles/12858164-manage-subscription-faqs)

### Inferences
- Trial timing matters: starting on Starter forfeits the Pro trial, so if Pro is the destination, start the 14-day trial on Pro.

### Gaps
- Docs silent: whether the 51st subscription fails at checkout, is created but flagged, or how existing 50 keep billing. The wording only says new subscriptions stop.
- Docs silent: an explicit written statement that Free has no transaction fee.

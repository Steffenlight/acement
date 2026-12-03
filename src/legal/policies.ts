// LIGHT policy pages. Structure modelled on Mars Men (offer, privacy) and the
// Primal Viking group (dispute clauses); reasoning in
// ~/light-ads/research/terms-teardown/RECOMMENDATION.md. Wording is our own.
// Keep prices and cadences in step with SubscriptionSelector's RENEWAL table.

export type PolicySection = { heading: string; body: string[]; list?: string[] }
export type Policy = { title: string; updated: string; intro: string; sections: PolicySection[] }

const UPDATED = 'November 9, 2026'
const CO = 'NAMSA MEDTECH LLC'
const EMAIL = 'support@lighthealth.co'

const subscription: Policy = {
  title: 'Subscription policy',
  updated: 'December 3, 2026',
  intro: `LIGHT is sold as a subscription by ${CO}, a Wyoming limited liability company ("LIGHT", "we", "us"). This section explains how billing, renewals and cancellation work.`,
  sections: [
    {
      heading: 'Plans and billing',
      body: ['When you subscribe, you authorize us to charge your payment method today and again on each renewal date until you cancel. The price you pay on renewal is the same price you paid on your first order, unless we notify you of a change in advance.'],
      list: [
        '3-month plan: 3 bottles (180 tablets) for $297, billed and shipped every 12 weeks (84 days).',
        '1-month plan: 1 bottle (60 tablets) for $125, billed and shipped every 4 weeks (28 days).',
        'The dose is 2 tablets a day, so each bottle holds a 30-day supply. Billing runs every 28 days, not by calendar month, so your next bottle arrives before you run out and a 1-month plan renews 13 times a year.',
      ],
    },
    {
      heading: 'Renewal reminders',
      body: ['We email you at least 3 days before every renewal charge with the amount, the date, and a link to skip, pause or cancel.'],
    },
    {
      heading: 'Skip, pause, change or cancel',
      body: [
        'You can manage your subscription yourself at any time from your account, or from the link in any order or reminder email. Changes and cancellations must be made at least 24 hours before your next renewal date to apply to that renewal.',
        `If you cannot access your account, email ${EMAIL} before the renewal date and we will cancel for you. A cancellation request received in time will always be honored.`,
      ],
    },
    {
      heading: 'After a renewal has been charged',
      body: [
        'Renewal orders that have already been charged are not refundable and are not covered by the money-back guarantee, which applies to your first order only. Cancelling stops all future renewals.',
        'If we charge you after you cancelled in time, charge you the wrong amount, or charge you twice, we will refund that charge in full. Please contact us first so we can fix it quickly.',
      ],
    },
    {
      heading: 'Failed payments',
      body: ['If a renewal payment fails, we may retry it over the following days and will pause shipment until it succeeds. We will email you if we cannot take payment.'],
    },
    {
      heading: 'Price changes',
      body: ['We will email you at least 30 days before any price change takes effect on your subscription. You can cancel before then if you do not want to continue at the new price.'],
    },
  ],
}

const refund: Policy = {
  title: 'Refund policy',
  updated: 'December 3, 2026',
  intro: 'Every new LIGHT customer gets a 90-day money-back guarantee on their first order. This section explains exactly what it covers and what you need to do to qualify.',
  sections: [
    {
      heading: 'The 90-day guarantee',
      body: ['If LIGHT is not right for you after you have used it as described below, we will refund your first order to your original payment method.'],
      list: [
        'It applies to your first order only, once per customer and household.',
        'It does not cover renewal orders, repeat orders or duplicate orders. Example: on the 1-month plan, your first bottle is covered, but bottles charged on later renewals are not.',
        'On the 3-month plan, the whole first order of 3 bottles is covered.',
        'Please take LIGHT as directed on the label. The guarantee is for people who tried it.',
      ],
    },
    {
      heading: 'Minimum use and daily log',
      body: ['To qualify, you must use LIGHT for the minimum period for your plan and log your daily dose in your LIGHT tracker (your personal "My progress" page, linked in your order emails).'],
      list: [
        '3-month plan: you must use LIGHT for the full 90 days and log your dose on at least 80 of those 90 days.',
        '1-month plan: you must use LIGHT for at least 30 days and log your dose on at least 25 of those 30 days.',
        'Your 90-day period starts on the first day you log a dose in the tracker.',
        'Each day can only be logged on that day. Missed days cannot be added later.',
        'We check your tracker log when you request a refund. Requests that do not meet the minimum for your plan are not eligible.',
        'Your tracker counter shows how many days you have logged.',
      ],
    },
    {
      heading: 'How to request a refund',
      body: [`Once you meet the minimum for your plan, email ${EMAIL} with your order number, no later than 30 days after your 90-day period ends. We will confirm your eligibility and, if a return is needed, send you return instructions. Returns sent without instructions cannot be accepted. Approved refunds are issued within 10 business days; your bank may take a few more days to show it.`],
    },
    {
      heading: 'Damaged, wrong or missing orders',
      body: ['If any order, including a renewal, arrives damaged, defective or wrong, or never arrives, contact us within 30 days of the expected delivery date and we will replace it or refund it at no cost to you.'],
    },
    {
      heading: 'Renewal charges',
      body: ['Renewal orders already charged are not refundable, except where we charged you after a valid cancellation, charged the wrong amount, or made a billing error. See our Subscription Policy.'],
    },
    {
      heading: 'Please contact us before your bank',
      body: ['We resolve refund requests faster than a card dispute can. Disputing a charge you are eligible to have refunded by us will usually delay your money.'],
    },
  ],
}

const terms: Policy = {
  title: 'Terms and conditions',
  updated: UPDATED,
  intro: `These terms are an agreement between you and ${CO}, a Wyoming limited liability company that sells LIGHT ("LIGHT", "we", "us"). By using lighthealth.co or buying LIGHT you agree to them. Please read section 9: it requires disputes to be resolved by individual arbitration and waives class actions.`,
  sections: [
    {
      heading: '1. Eligibility',
      body: ['You must be at least 18 years old and able to enter a binding contract to buy LIGHT.'],
    },
    {
      heading: '2. Health information',
      body: [
        'LIGHT is a dietary supplement. It is not a drug and is not intended to diagnose, treat, cure or prevent any disease. These statements have not been evaluated by the Food and Drug Administration. Nothing on this site is medical advice.',
        'Talk to your doctor before taking LIGHT if you are pregnant or nursing, under 18, have a medical condition, take prescription medication, or use a GLP-1 medication such as semaglutide or tirzepatide. Stop taking LIGHT and seek medical advice if you have an adverse reaction. Individual results vary.',
      ],
    },
    {
      heading: '3. Orders, pricing and payment',
      body: [
        'Prices are shown in US dollars at checkout and may change, but a change never affects an order you have already placed, and subscribers get 30 days\' notice. We may refuse or cancel an order, for example for suspected fraud, resale, or a pricing error, and will refund any amount charged.',
        'You authorize us and our payment processors to charge the payment method you provide for your order and any taxes and shipping shown at checkout.',
      ],
    },
    {
      heading: '4. Subscriptions and automatic renewal',
      body: ['LIGHT plans renew automatically. The 3-month plan renews at $297 every 12 weeks and the 1-month plan at $125 every 4 weeks, until you cancel. We email a reminder at least 3 days before each renewal. You can cancel anytime in your account up to 24 hours before your renewal date. Charged renewals are not refundable except for billing errors. Our Subscription Policy is part of these terms.'],
    },
    {
      heading: '5. Refunds and guarantee',
      body: ['Your first order is covered by a 90-day money-back guarantee as described in our Refund Policy, which is part of these terms.'],
    },
    {
      heading: '6. Shipping',
      body: ['We ship to addresses in the United States. Title and risk of loss pass to you when we hand your order to the carrier. Delivery dates are estimates.'],
    },
    {
      heading: '7. Reviews and content you submit',
      body: ['If you submit a review, photo, video or story, you grant us a worldwide, royalty-free, perpetual license to use, edit and publish it, with your first name and last initial, in our marketing. You confirm it is your own honest experience. We do not edit reviews to change their meaning.'],
    },
    {
      heading: '8. Use of the site',
      body: ['All content on this site belongs to LIGHT or its licensors. Do not copy it for commercial use, scrape the site, interfere with its security, or use it unlawfully. We may suspend access for misuse.'],
    },
    {
      heading: '9. Dispute resolution, arbitration and class action waiver',
      body: [
        `Informal resolution first. Before starting any claim, you and we agree to try to resolve it informally. Send a written notice describing the dispute and the relief sought to ${EMAIL} (or, for us, to the email on your account). Neither side may start arbitration until 60 days after the notice is received.`,
        'Binding individual arbitration. Any dispute arising from these terms, our products or our site will be resolved by binding arbitration administered by the American Arbitration Association under its Consumer Arbitration Rules, rather than in court. Either party may instead bring an individual claim in small claims court. The arbitrator may award the same individual relief a court could. We will pay the filing and arbitrator fees beyond the amount you would pay to file in court, unless the arbitrator finds your claim frivolous.',
        'Class action waiver. You and we may bring claims only individually, and not as a plaintiff or class member in any class, collective or representative proceeding. The arbitrator may not consolidate claims of more than one person.',
        'Mass filings. If 25 or more similar arbitration demands are filed by or with the help of the same law firm or group, they will be administered in batches of up to 10 at a time, with the rest held until each batch is resolved. Statutes of limitation are paused for held claims.',
        `Opt-out. You may opt out of this section by emailing ${EMAIL} within 30 days of your first purchase with your name and the words "arbitration opt-out". Opting out does not affect any other part of these terms.`,
        'If the class action waiver is found unenforceable for a claim, that claim will proceed in court and not in arbitration, and the rest of this section still applies.',
      ],
    },
    {
      heading: '10. Disclaimers',
      body: ['Except as stated in these terms, LIGHT and this site are provided "as is" and, to the extent the law allows, we disclaim implied warranties including merchantability and fitness for a particular purpose. Some states do not allow these exclusions, so they may not apply to you.'],
    },
    {
      heading: '11. Limitation of liability',
      body: ['To the extent the law allows, we are not liable for indirect, incidental, special or consequential damages, and our total liability for any claim is limited to the greater of the amount you paid us in the 6 months before the claim or $100. This does not limit liability that cannot be limited by law, such as for personal injury caused by our negligence.'],
    },
    {
      heading: '12. Governing law',
      body: ['These terms are governed by the laws of the State of Wyoming and the Federal Arbitration Act, without regard to conflict-of-law rules. Any claim not subject to arbitration will be brought in the state or federal courts located in Wyoming, unless the law of your state requires otherwise.'],
    },
    {
      heading: '13. Text messages',
      body: ['If you opt in to texts, you agree to receive recurring automated marketing and order messages from LIGHT at the number you gave us. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.'],
    },
    {
      heading: '14. Changes and general terms',
      body: [
        'We may update these terms by posting a new version with a new date. Changes apply to orders placed after the update. If any part is found unenforceable, the rest stays in effect. These terms, with the policies they refer to, are the whole agreement between us.',
        `Questions: ${EMAIL}.`,
      ],
    },
  ],
}

const privacy: Policy = {
  title: 'Privacy policy',
  updated: UPDATED,
  intro: `This policy explains how ${CO}, a Wyoming limited liability company that sells LIGHT ("LIGHT", "we", "us"), collects, uses and shares personal information when you use lighthealth.co or buy from us. Information about your health is also covered by our Consumer Health Data Privacy Policy.`,
  sections: [
    {
      heading: 'What we collect',
      body: ['We collect information you give us, information collected automatically, and information from partners.'],
      list: [
        'Contact and order details: name, email, phone, shipping and billing address, order history, subscription status.',
        'Payment details: handled by our payment processors. We do not store full card numbers.',
        'Messages you send us, reviews, and answers to surveys or quizzes.',
        'Device and usage data: IP address, browser, pages viewed, referring site, approximate location, collected with cookies, pixels and similar tools.',
        'Information from advertising and analytics partners, such as which ad brought you to our site.',
      ],
    },
    {
      heading: 'How we use it',
      list: [
        'To process orders, renewals, shipping, refunds and support.',
        'To send renewal reminders and order updates.',
        'To send marketing by email or text where you have agreed or the law allows.',
        'To measure and improve our site and advertising.',
        'To prevent fraud, enforce our terms and meet legal duties.',
      ],
      body: [],
    },
    {
      heading: 'How we share it',
      body: [
        'We share personal information with service providers who help us run the business (payment, subscription management, shipping, email and text, customer support, hosting and analytics), under contracts that limit their use of it.',
        'We also share device and usage data with advertising partners such as Meta and Google to show you relevant ads and measure them. Some state laws treat this as "selling" or "sharing" personal information or "targeted advertising". You can opt out at any time, as described below. We do not sell personal information for money, and we do not share quiz answers or other health details with advertising partners.',
        'We may also disclose information when the law requires it, to protect rights and safety, or as part of a sale or merger of the business.',
      ],
    },
    {
      heading: 'Cookies and tracking',
      body: ['We use strictly necessary, analytics and advertising cookies and pixels. You can block cookies in your browser settings. We honor Global Privacy Control (GPC) signals as a request to opt out of targeted advertising and sharing for that browser.'],
    },
    {
      heading: 'Text messages',
      body: ['If you opt in to texts, we use your number to send the messages you agreed to. We do not share your phone number or text opt-in data with third parties for their own marketing. Reply STOP to any message to opt out.'],
    },
    {
      heading: 'Your privacy rights',
      body: [
        `Depending on where you live (including California, Colorado, Connecticut, Texas, Virginia, Washington and other states), you may have the right to know what we hold about you, get a copy, correct it, delete it, opt out of targeted advertising, sale or sharing, and limit the use of sensitive information. To use these rights, email ${EMAIL} with the subject "Privacy request". We will verify your identity and respond within 45 days. You may use an authorized agent. If we deny your request you can appeal by replying to our decision. We will not treat you differently for using your rights.`,
      ],
    },
    {
      heading: 'Retention and security',
      body: ['We keep personal information as long as needed for the purposes above and for legal, tax and accounting requirements, then delete or de-identify it. We use reasonable safeguards, but no system is fully secure.'],
    },
    {
      heading: 'Children',
      body: ['LIGHT is for adults. We do not knowingly collect information from anyone under 18.'],
    },
    {
      heading: 'Changes and contact',
      body: [`We will post updates here with a new date. Questions: ${EMAIL}.`],
    },
  ],
}

const healthData: Policy = {
  title: 'Consumer health data privacy policy',
  updated: UPDATED,
  intro: `This policy applies to "consumer health data" as defined by Washington's My Health My Data Act, Nevada law and similar state laws. Because LIGHT supports appetite and weight goals, information such as your purchase of LIGHT can be health data. ${CO} ("LIGHT", "we") handles it as described here.`,
  sections: [
    {
      heading: 'Health data we collect',
      list: [
        'The fact that you bought or subscribe to LIGHT.',
        'Answers you give in quizzes, surveys, coaching calls or support messages, such as weight goals, appetite, energy, or medications you mention.',
        'Reviews or stories you send that describe your health.',
      ],
      body: [],
    },
    {
      heading: 'Why we collect it',
      body: ['Only to fulfill and support your orders, run any coaching or follow-up you asked for, respond to you, and improve our products. We collect it with your consent when you provide it, and we use it only for the purpose you gave it for.'],
    },
    {
      heading: 'Sources',
      body: ['Directly from you, and from our order and subscription systems.'],
    },
    {
      heading: 'Who we share it with',
      body: ['Service providers that process it for us under contract (order, subscription, email, support and coaching tools). We do not sell consumer health data, and we do not send quiz answers, health details or health-related events to advertising platforms. We share it with anyone else only with your separate consent or when the law requires.'],
    },
    {
      heading: 'Your rights',
      body: [`You can ask us to confirm whether we hold your health data, get a list of who we shared it with, get a copy, delete it, or withdraw your consent. Email ${EMAIL} with the subject "Health data request". We respond within 45 days and you can appeal a denial by replying to our decision. If your appeal is denied you may contact your state attorney general.`],
    },
    {
      heading: 'Contact',
      body: [`${CO}, ${EMAIL}.`],
    },
  ],
}

export const POLICIES = { terms, privacy, subscription, refund, healthData }
export type PolicyKey = keyof typeof POLICIES

/* One /policy page (2026-12-03). Order on the page; refunds deliberately not first.
 * Old paths redirect to /policy#<id>. */
export const POLICY_ORDER: { id: string; key: PolicyKey; oldPath: string }[] = [
  { id: 'terms', key: 'terms', oldPath: '/terms-and-conditions' },
  { id: 'subscription', key: 'subscription', oldPath: '/subscription-policy' },
  { id: 'refund', key: 'refund', oldPath: '/refund-policy' },
  { id: 'privacy', key: 'privacy', oldPath: '/privacy-policy' },
  { id: 'health-data', key: 'healthData', oldPath: '/consumer-health-data' },
]

export const POLICY_ROUTES: { path: string; key: PolicyKey; label: string }[] = [
  { path: '/terms-and-conditions', key: 'terms', label: 'Terms' },
  { path: '/privacy-policy', key: 'privacy', label: 'Privacy' },
  { path: '/subscription-policy', key: 'subscription', label: 'Subscription' },
  { path: '/refund-policy', key: 'refund', label: 'Refunds' },
  { path: '/consumer-health-data', key: 'healthData', label: 'Consumer Health Data' },
]

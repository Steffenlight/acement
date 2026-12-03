import React, { useState } from 'react'
import type { JSX } from 'react/jsx-runtime'

import SubscriptionRadio from './SubscriptionRadio.tsx'
import SupplyPrice from './SupplyPrice.tsx'
import SubscriptionDetails from './SubscriptionDetails.tsx'
import AddToCartButton from './AddToCartButton.tsx'
import { OFFER, batchLine, SHIP_TODAY } from '../../lib/offer.ts'
import { formatLeft } from '../../lib/useCountdown.ts'


// Two supply tiers, 3-month first and selected on load. Restores the captured
// radio group that the single-price offer band replaced, cut from four tiers
// to two; OfferBand is gone from the buy box because its $59/$118 contradicted
// whatever tier is selected. Prices live in SupplyPrice.
const TIERS: { id: string; badge?: string }[] = [
    { id: "m3", badge: "Clinically Recommended" },
    { id: "m1" }
]


// Component

        function SubscriptionSelector() {
            const [selected, setSelected] = useState<string>(TIERS[0].id);

            return (
                <div className={"chakra-stack product_subscriptionMultiVariant css-fci8ch"}>
                    {/* The "Subscribe & Save:" heading is gone; the tiers say
                        what they are. role/aria-label carry the group's name
                        now that no visible heading does. */}
                    <div className={"chakra-stack css-8pfri0"} role={"radiogroup"} aria-label={"Subscription supply"}>
                        {TIERS.map((tier) => (
                            <SubscriptionOption
                                key={tier.id}
                                dataId={tier.id}
                                badge={tier.badge}
                                selected={selected === tier.id}
                                onSelect={() => setSelected(tier.id)}
                            />
                        ))}
                    </div>
                    <div className={"chakra-stack product_ctas css-1j7yyl0"}>
                        <UrgencyLine />
                        <div className={"chakra-stack css-xqcv1s"}>
                            <div className={"css-165casq"}>
                                <AddToCartButton dataId="0" tier={selected} />
                            </div>
                        </div>
                        <ConsentLine tier={selected} />
                    </div>
                </div>
            )
        }


// Subcomponents

        // Renewal disclosure under the button: price, cadence, that it renews
        // until cancelled, and how to cancel. Primal Viking ships with none of
        // this; a charge the buyer can't tie to a disclosure is the classic
        // chargeback. Decided 2026-11-09, offers-playbook/decisions.md.
        // 2026-11-20: the 3-pack's first order is lower than its renewal
        // (1st month free), so today and renewal are stated separately.
        const RENEWAL: Record<string, { today: string; price: string; every: string }> = {
            "m3": { today: `$${OFFER.m3.firstOrder}`, price: `$${OFFER.m3.renewal}`, every: OFFER.m3.every },
            "m1": { today: `$${OFFER.m1.firstOrder}`, price: `$${OFFER.m1.renewal}`, every: OFFER.m1.every }
        }

        function ConsentLine({ tier }: { tier: string }) {
            const { today, price, every } = RENEWAL[tier] ?? RENEWAL["m3"];
            const link = { color: "inherit", textDecoration: "underline" };
            return (
                <p style={{ margin: "4px 0 0", fontSize: 12, lineHeight: 1.5, color: "var(--timeline-colors-blackAlpha-700)", textAlign: "center" }}>
                    {today} today, then {price} every {every} until you cancel. We email you 3 days before each renewal.
                    Cancel anytime in your account. By ordering you agree to our{" "}
                    <a href={"/policy#terms"} style={link}>Terms</a>,{" "}
                    <a href={"/policy#subscription"} style={link}>Subscription Policy</a> and{" "}
                    <a href={"/policy#refund"} style={link}>Refund Policy</a>.
                </p>
            )
        }

        // One quiet line above the button: the month's batch, plus the
        // same-day shipping cutoff once SHIP_TODAY is enabled in lib/offer.ts.
        // Small grey text, no marquee, no red: Primal Queen's urgency, calm.
        function UrgencyLine() {
            const now = new Date();
            const parts = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: false, timeZone: 'America/New_York' }).formatToParts(now);
            const h = Number(parts.find(x => x.type === 'hour')?.value ?? 0);
            const m = Number(parts.find(x => x.type === 'minute')?.value ?? 0);
            const msLeft = ((SHIP_TODAY.cutoffHourET - h) * 60 - m) * 60_000;
            const shipsToday = SHIP_TODAY.enabled && msLeft > 0;
            return (
                <p style={{ margin: "0 0 2px", fontSize: 13, lineHeight: 1.4, color: "var(--timeline-colors-blackAlpha-700)", textAlign: "center" }}>
                    <span aria-hidden="true" style={{ display: "inline-block", width: 6, height: 6, borderRadius: 3, background: "#d93a2b", marginRight: 6, verticalAlign: "1px" }} />
                    {batchLine(now)}{shipsToday ? ` · Order in ${formatLeft(msLeft)}, ships today` : ""}
                </p>
            )
        }

        // The selected tier takes the capture's dark-bordered panel (css-ni68),
        // a filled dot (--dot-size: scale(1) on css-1tmvjb4) and the cadence
        // rows; an unselected one takes the light panel and an empty dot that
        // half-fills on hover. In the capture those looks were baked into
        // separate variants, so selection could not move.
        function SubscriptionOption({
            dataId,
            badge,
            selected,
            onSelect
        }: {
            dataId: string;
            badge?: string;
            selected: boolean;
            onSelect: () => void;
        }) {
            return (
                <label className={"css-4g6ai3"}>
                    <SubscriptionRadio dataId={dataId} checked={selected} onChange={onSelect} />
                    <div className={selected ? "css-ni68" : "css-lx70yz"}>
                        {badge !== undefined && (
                            <span className={"chakra-badge css-1cym26v"}>
                                <span className={"css-1tqud6q"}>
                                    {badge}
                                </span>
                            </span>
                        )}
                        <div className={selected ? "css-1tmvjb4" : "css-1kca32o"}>
                            <span className={selected ? "css-w36mm4" : "css-6shprh"}>

                            </span>
                            <SupplyPrice dataId={dataId} />
                        </div>
                        {selected && (
                            <div className={"css-i6bazn"} style={{height:"auto"}}>
                                <SubscriptionDetails dataId={dataId} />
                            </div>
                        )}
                    </div>
                </label>
            )
        }


export { ConsentLine, UrgencyLine }
export default SubscriptionSelector

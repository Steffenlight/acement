import React, { useState } from 'react'
import type { JSX } from 'react/jsx-runtime'

import { ArrowRight } from './OfferBand.tsx'
import { checkoutUrlFor } from '../../lib/shopifyCart.ts'



        type AddToCartButtonData = {
            className: string;
            content: React.ReactNode;
        }
    
// Component

        // `tier` is the selected supply tier; clicking builds a Shopify cart for
        // it and hands the buyer to Shopify's checkout.
        function AddToCartButton({ dataId, tier = "m3" }: { dataId: string; tier?: string }) {
            const { className, content }: AddToCartButtonData = getAddToCartButtonData(dataId);
            const [busy, setBusy] = useState(false);

            async function goToCheckout() {
                if (busy) return;
                setBusy(true);
                try {
                    window.location.href = await checkoutUrlFor(tier);
                } catch (error) {
                    console.error(error);
                    alert("Checkout is unavailable right now. Please try again in a moment.");
                    setBusy(false);
                }
            }

            return (
                <button type={"button"} className={className} onClick={goToCheckout} disabled={busy} aria-busy={busy}>
                    <span className={"children"}>
                        {content}
                    </span>
                </button>
            );
        }
    


        function getAddToCartButtonData(id: string): AddToCartButtonData {
            const stringId = String(id);

            if (stringId === "1") {
                return {
                    className: "chakra-button button--add-to-cart css-1h7ja34",
                    content: (
                        <>
                            One-time purchase ·
                            <span className={"chakra-text css-1ve822l"}>
                                $
                                99
                            </span>
                        </>
                    ),
                };
            }

            // The subscription CTA. ob-cta restyles it as the page's one loud
            // element; the one-time purchase button above keeps css-sce20v's
            // captured look, so the override is scoped to this class only.
            return {
                className: "chakra-button button--add-to-cart css-sce20v ob-cta",
                content: (
                    <>
                        Add to cart
                        <ArrowRight />
                    </>
                ),
            };
        }
    

export default AddToCartButton

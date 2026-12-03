import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Price from './Price.tsx'
import { OFFER } from '../../lib/offer.ts'


        type SupplyPriceData = {
            months: number;
            monthlyPrice: string;
            savingsPercent?: string;
            savingsLabel?: string;
            priceWhole: string;
            priceDecimal?: string;
            wasWhole?: string;
            wasThousands?: string;
        };

// Component

        function SupplyPrice({ dataId }: { dataId: string }) {
            const data: SupplyPriceData = getSupplyPriceData(dataId);

            return (
                <div className={"chakra-stack css-mmcuap"}>
                    <div className={"css-1ialerq"}>
                        <span className={"chakra-text css-1h8ehqw"}>
                            {data.months}-month supply
                        </span>
                        <span className={"chakra-text css-t9vpo3"}>
                            $
                            {data.monthlyPrice}
                            <span className={"chakra-text css-8s2k68"}>
                                /4 wks
                            </span>
                        </span>
                    </div>
                    <div className={"css-9n95wr"}>
                        {(data.savingsLabel ?? data.savingsPercent) !== undefined && (
                            <span className={"chakra-text price--saved css-1kme82f"}>
                                {data.savingsLabel ?? `Save ${data.savingsPercent}%`}
                            </span>
                        )}
                        <div className={"css-mslifs"}>
                            <div className={"css-1rmue71"}>
                                <span className={"css-idkz9h"}>
                                    Price
                                </span>
                                <PriceValue
                                    whole={data.priceWhole}
                                    decimal={data.priceDecimal}
                                />
                                {data.wasWhole !== undefined && (
                                    <>
                                        <span className={"css-idkz9h"}>
                                            Was
                                        </span>
                                        <PriceValue
                                            whole={data.wasWhole}
                                            thousands={data.wasThousands}
                                            was
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }


// Subcomponents

        function PriceValue({
            whole,
            decimal,
            thousands,
            was = false
        }: {
            whole: string;
            decimal?: string;
            thousands?: string;
            was?: boolean;
        }) {
            return (
                <span className={was ? "chakra-text price--was css-45kggr" : "chakra-text price css-1eogrsf"}>
                    $
                    {whole}
                    {thousands !== undefined && (
                        <>
                            ,
                            {thousands}
                        </>
                    )}
                    {decimal !== undefined && (
                        <span className={"decimal"}>
                            .
                            {decimal}
                        </span>
                    )}
                </span>
            );
        }



        // Two supply tiers. The captured 1/2/4/12-month ladder is gone; these
        // are ACE's own numbers.
        //
        // $125/mo is the reference price, so the 1-month tier carries no
        // "Save" line and nothing struck through — there is no higher price to
        // strike it against. The 3-month tier's $375 is three months at that
        // reference, against $297 charged, which is 20.8% off. The label says
        // 25% by decision (2026-09-27), not by arithmetic: the $99, $297 and
        // $375 figures are unchanged, so the percentage no longer matches the
        // strike-through. Reconcile one or the other before this drives spend.
        function getSupplyPriceData(id: string): SupplyPriceData {
            const stringId = String(id);

            const data: Record<string, SupplyPriceData> = {
                // 2026-11-20: 1st month free (Primal Queen structure). First
                // order $250 = 2 boxes at list, struck against 3 at list.
                // Per-box shows the first order split over 3 boxes ($83);
                // renewal rate ($99) is in the consent line. Steffen 2026-11-20.
                "m3": {
                    months: 3,
                    monthlyPrice: String(Math.round(OFFER.m3.firstOrder / OFFER.m3.boxes)),
                    savingsLabel: "1st month free",
                    priceWhole: String(OFFER.m3.firstOrder),
                    wasWhole: String(OFFER.m3.list)
                },
                "m1": {
                    months: 1,
                    monthlyPrice: "125",
                    priceWhole: "125"
                }
            };

            return data[stringId] ?? data["m3"];
        }


export default SupplyPrice

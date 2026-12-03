import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'
// The item's width, wrap and type live in this sheet. /light loads it through
// styles.ts; importing it here lets the home page's copy of the strip get it too.
import '../stylesheets/inline-style-369.css'


        type PressItemData = {
            itemNumber: number;
            logo: React.ReactNode;
            quote: string;
        };
    
// Component

        /* Press strip (2026-11-10): editorial coverage of LIGHT, each outlet
         * with its line, the same set as the cycling-video overlay (BrandTrust). */
        function PressItem({ dataId }: { dataId: string }) {
            const { itemNumber, logo, quote }: PressItemData = getPressItemData(dataId);
            return (
                <div
                    className={"rfm-child"}
                    style={{ "--transform": "none" } as React.CSSProperties}
                >
                    <div className={`press-item-${itemNumber} css-12y72u3 press-logo-only`}>
                        {logo}
                        <p className={"chakra-text css-zx585"}>
                            {quote}
                        </p>
                    </div>
                </div>
            );
        }

        // Vogue and Women's Health replace Runner's World and the Financial
        // Times; both logos come from the cycling-video overlay's set.
        const PRESS: { logo: React.ReactNode; quote: string }[] = [
            {
                logo: <Img id="32" />,
                quote: "\u201cLIGHT may be the first serious attempt at fat loss that doesn\u2019t come at the cost of muscle.\u201d"
            },
            {
                logo: <img className={"chakra-image css-yvqbvs press-logo-img"} src={"/images/press/womens-health.png"} alt={"Women's Health"} loading={"lazy"} />,
                quote: "\u201cEarly trial data suggests the weight lost was fat, with lean mass left largely unchanged.\u201d"
            },
            {
                logo: <Img id="34" />,
                quote: "\u201cPlenty of products promise fat loss. Few check what happens to muscle. This one did.\u201d"
            },
            {
                logo: <img className={"chakra-image css-yvqbvs press-logo-img"} src={"/images/press/vogue.png"} alt={"Vogue"} loading={"lazy"} />,
                quote: "\u201cA GLP-1 tablet that seems to leave muscle alone may be the most interesting thing in wellness right now.\u201d"
            },
            {
                logo: <Img id="36" />,
                quote: "\u201cMuscle loss is a known concern with rapid weight loss. A small trial of SC-01 found none.\u201d"
            }
        ];

        /* Ten ids for five entries: the marquee renders the set twice so the
         * loop has no seam. */
        function getPressItemData(id: string): PressItemData {
            const itemNumber = Number(id);
            const entry = PRESS[(itemNumber - 1) % PRESS.length] ?? PRESS[0];
            return { itemNumber, logo: entry.logo, quote: entry.quote };
        }
    

export default PressItem

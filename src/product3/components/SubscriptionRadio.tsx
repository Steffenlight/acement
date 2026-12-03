import React from 'react'
import type { JSX } from 'react/jsx-runtime'


// The visually hidden input behind each supply tier's label. The capture
// carried Timeline's Shopify variant and selling-plan gids and a hard-coded
// `checked`, which made the group static. Selection is state now, so the ids
// are this page's own; real gids go back in when the cart is wired up.
        function SubscriptionRadio({
            dataId,
            checked,
            onChange
        }: {
            dataId: string;
            checked: boolean;
            onChange: () => void;
        }) {
            return (
                <input
                    id={`supply-${dataId}`}
                    type={"radio"}
                    value={dataId}
                    checked={checked}
                    onChange={onChange}
                    name={"subscription"}
                    style={{border:"0px", clip:"rect(0px,0px,0px,0px)", height:"1px", width:"1px", margin:"-1px", padding:"0px", overflow:"hidden", whiteSpace:"nowrap", position:"absolute"}}
                >
                </input>
            );
        }


export default SubscriptionRadio

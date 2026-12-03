import React from 'react'
import type { JSX } from 'react/jsx-runtime'
import { Link } from 'react-router-dom'

import LightWordmark from './icons/LightWordmark.tsx'


/* Header home link. Still named TimelineHomeLink because the captured markup
 * and its css-8b2aw2 grid placement are wired to that name throughout; only
 * the mark inside it changed.
 *
 * LIGHT site-wide. This was briefly routed — LIGHT on /light, ACE MEN
 * everywhere else — and is now the one mark on every page. AceMenWordmark is
 * still in icons/ and still used by the comparison table's ACE column on the
 * three product pages, which is a product identity rather than the site's. */
function TimelineHomeLink() {
    return <Link to="/" className={"chakra-link css-8b2aw2"} title={"Home"}>
    	<LightWordmark />
    </Link>
}


export default TimelineHomeLink

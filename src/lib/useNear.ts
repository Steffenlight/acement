import { useEffect, useState } from 'react'
import type React from 'react'


/* True once the element is within `margin` of the viewport, and stays true.
 * Used to hold back video src until a clip is close to the screen, so
 * below-the-fold videos never compete with the top of the page for
 * bandwidth (2026-12-03 speed pass: /light was pulling 9.6 MB of video on
 * load). Same idea as the footer's useNear in SiteFooter.tsx. */
export function useNear(ref: React.RefObject<Element | null>, margin = '600px') {
    const [near, setNear] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el || near) return
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setNear(true); io.disconnect() }
        }, { rootMargin: margin })
        io.observe(el)
        return () => io.disconnect()
    }, [ref, margin, near])

    return near
}

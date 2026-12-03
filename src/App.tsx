import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import AnnouncementBar from './components/AnnouncementBar.tsx'
import EmptyContainer from './components/EmptyContainer.tsx'
import Footer from './components/Footer.tsx'
import SiteHeader from './components/SiteHeader.tsx'
import SiteFooter from './components/SiteFooter.tsx'
import { POLICY_ORDER } from './legal/policies.ts'
import { PixelRouteTracker } from './lib/metaPixel.ts'
// Real-visitor load times (Vercel Speed Insights, 2026-12-03): tells us how fast
// pages load on visitors' own phones, which Lighthouse only estimates.
import { SpeedInsights } from '@vercel/speed-insights/react'
// Off until Speed Insights is switched on for the project in the Vercel
// dashboard. Before that its script 404s, and the stale-page guard in
// index.html would reload the page on that failed script.
const SPEED_INSIGHTS_ON = false

/* Every page loads on demand (speed pass 2026-12-03). Before this, one bundle
 * carried every page and its CSS, so a visitor on /light also downloaded the
 * home page, the science page, the tracker and the test pages. Each page now
 * ships as its own chunk with its own CSS; the shared header and footer stay
 * in the main bundle. */
const MitopurePage = React.lazy(() => import('./components/MitopurePage.tsx'))
const ContactPage = React.lazy(() => import('./components/AcementSite.tsx').then(m => ({ default: m.ContactPage })))
const FullProductPage3 = React.lazy(() => import('./product3/FullProductPage.tsx'))
const FullProductPageV2 = React.lazy(() => import('./product3/FullProductPageV2.tsx'))
const FullProductPageV3 = React.lazy(() => import('./product3/FullProductPageV3.tsx'))
const LightSciencePage = React.lazy(() => import('./components/LightSciencePage.tsx'))
const PolicyPage = React.lazy(() => import('./components/PolicyPage.tsx'))
const MyProgressPage = React.lazy(() => import('./tracker/MyProgressPage.tsx'))

import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';

function AppContent() {
    const location = useLocation();

    return (
        <>
        <body className={"chakra-ui-light"}>
        <div id={"__next"}>
        {/* header-over-hero: the header floats over the home hero
            (stylesheets/header-over-hero.css). */}
        <div className={"css-10aoefm header-over-hero"}>
        <div className={"header css-11kngrn"} id={"header"}>
        <div className={"chakra-collapse"} style={{overflow:"hidden", display:"block", opacity:"1", height:"auto"}}>
        <AnnouncementBar />
        </div>
        <div className={"headroom-wrapper"} style={{height:"80px"}}>
        <div style={{position:"relative", top:"0", left:"0", right:"0", zIndex:"1", WebkitTransform:"translate3D(0,0,0)", MsTransform:"translate3D(0,0,0)", transform:"translate3D(0,0,0)", transition:"transform var(--header-transition)"}} className={"headroom headroom--unfixed"}>
        <div className={"css-0"}>
        <SiteHeader />
        </div>
        </div>
        </div>
        </div>
        <React.Suspense fallback={null}><MitopurePage /></React.Suspense>
        <SiteFooter />
        </div>
        </div>
        <next-route-announcer>
        <p id={"__next-route-announcer__"} role={"alert"} style={{border:"0px", clip:"rect(0px,0px,0px,0px)", height:"1px", margin:"-1px", overflow:"hidden", padding:"0px", position:"absolute", top:"0px", width:"1px", whiteSpace:"nowrap", overflowWrap:"normal"}}></p>
        </next-route-announcer>
        <div className={"chakra-portal"}></div>
        <div className={"chakra-portal"}>
        <div role={"region"} id={"chakra-toast-manager-top"} style={{position:"fixed", zIndex:"var(--toast-z-index,5500)", pointerEvents:"none", display:"flex", flexDirection:"column", margin:"0px auto", top:"env(safe-area-inset-top,0px)", right:"env(safe-area-inset-right,0px)", left:"env(safe-area-inset-left,0px)"}}></div>
        <div role={"region"} id={"chakra-toast-manager-top-left"} style={{position:"fixed", zIndex:"var(--toast-z-index,5500)", pointerEvents:"none", display:"flex", flexDirection:"column", top:"env(safe-area-inset-top,0px)", left:"env(safe-area-inset-left,0px)"}}></div>
        <div role={"region"} id={"chakra-toast-manager-top-right"} style={{position:"fixed", zIndex:"var(--toast-z-index,5500)", pointerEvents:"none", display:"flex", flexDirection:"column", top:"env(safe-area-inset-top,0px)", right:"env(safe-area-inset-right,0px)"}}></div>
        <div role={"region"} id={"chakra-toast-manager-bottom-left"} style={{position:"fixed", zIndex:"var(--toast-z-index,5500)", pointerEvents:"none", display:"flex", flexDirection:"column", bottom:"env(safe-area-inset-bottom,0px)", left:"env(safe-area-inset-left,0px)"}}></div>
        <div role={"region"} id={"chakra-toast-manager-bottom"} style={{position:"fixed", zIndex:"var(--toast-z-index,5500)", pointerEvents:"none", display:"flex", flexDirection:"column", margin:"0px auto", bottom:"env(safe-area-inset-bottom,0px)", right:"env(safe-area-inset-right,0px)", left:"env(safe-area-inset-left,0px)"}}></div>
        <div role={"region"} id={"chakra-toast-manager-bottom-right"} style={{position:"fixed", zIndex:"var(--toast-z-index,5500)", pointerEvents:"none", display:"flex", flexDirection:"column", bottom:"env(safe-area-inset-bottom,0px)", right:"env(safe-area-inset-right,0px)"}}></div>
        </div>
        <div className={"chakra-portal"}></div>
        <span id={"recharts_measurement_span"} style={{position:"absolute", top:"-20000px", left:"0px", padding:"0px", margin:"0px", border:"none", whiteSpace:"pre", fontSize:"10px", letterSpacing:"0.9px"}}>
        0%
        </span>
        </body>
        </>
    );
}

/* Routes without the router, so the build-time prerender (entry-server.tsx)
 * can render /light with a StaticRouter. */
export function AppRoutes() {
    const defaultRoute = "/";

    return (
        <>
            <PixelRouteTracker />
            {SPEED_INSIGHTS_ON && <SpeedInsights />}
            <React.Suspense fallback={null}>
            <Routes>
                {defaultRoute !== '/' && <Route path="/" element={<Navigate to={defaultRoute} replace />} />}
                <Route path="/" element={<AppContent />} />
                {/* ACE MEN product page (src/product/) is archived, not deleted: see
                    src/product/ARCHIVED.md to restore it. Old ACE MEN and Mitopure
                    URLs send visitors to the LIGHT product page instead. */}
                {['/products/*', '/shop', '/benefits', '/about', '/faq', '/reviews', '/testimonials', '/blog', '/blog/*'].map(path => (
                    <Route key={path} path={path} element={<Navigate to="/light" replace />} />
                ))}
                <Route path="/light" element={<FullProductPage3 />} />
                <Route path="/light-v2" element={<FullProductPageV2 />} />
                <Route path="/light-v3" element={<FullProductPageV3 />} />
                <Route path="/light-warm" element={<Navigate to="/light" replace />} />
                <Route path="/science" element={<LightSciencePage />} />
                <Route path="/me/:token" element={<MyProgressPage />} />
                <Route path="/medical-and-scientific-statement" element={<Navigate to="/science" replace />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/policy" element={<PolicyPage />} />
                {POLICY_ORDER.map(({ id, oldPath }) => <Route key={oldPath} path={oldPath} element={<Navigate to={`/policy#${id}`} replace />} />)}
                <Route path="*" element={<AppContent />} />
            </Routes>
            </React.Suspense>
        </>
    );
}

function App() {
    return <Router><AppRoutes /></Router>
}

export default App

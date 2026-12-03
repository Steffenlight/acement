import React from 'react'
import { PageShell } from './AcementSite.tsx'
import '../stylesheets/science-seed.css'
import { POLICIES, POLICY_ORDER } from '../legal/policies.ts'

/* All LIGHT policies on one page, /policy (Steffen 2026-12-03). Seed look, same
 * classes as /science (stylesheets/science-seed.css): centred hero, sticky
 * contents, one section per policy. Refunds are deliberately not first.
 * Old per-policy URLs (/refund-policy etc.) redirect to /policy#<id>. */

function PolicyPage() {
    const [active, setActive] = React.useState(POLICY_ORDER[0].id)

    React.useEffect(() => {
        document.title = 'Policy | LIGHT'
        const hash = window.location.hash.slice(1)
        if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 0)

        const onScroll = () => {
            const line = window.innerHeight * 0.4
            let current = POLICY_ORDER[0].id
            for (const p of POLICY_ORDER) {
                const el = document.getElementById(p.id)
                if (el && el.getBoundingClientRect().top <= line) current = p.id
            }
            setActive(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <PageShell>
            <div className="sc">
                <header className="sc-hero">
                    <span className="sc-pill">Legal</span>
                    <h1>Policy</h1>
                    <p className="sc-lead">Terms, subscriptions, refunds and privacy for LIGHT, all in one place.</p>
                    <p className="sc-date">LIGHT is sold by NAMSA MEDTECH LLC</p>
                </header>

                <div className="sc-body">
                    <nav className="sc-toc" aria-label="Contents">
                        <p>Contents</p>
                        <ol>
                            {POLICY_ORDER.map(p => (
                                <li key={p.id}>
                                    <a href={`#${p.id}`} aria-current={active === p.id ? 'true' : undefined}>{POLICIES[p.key].title}</a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                    <div>
                        {POLICY_ORDER.map(p => {
                            const doc = POLICIES[p.key]
                            return (
                                <section key={p.id} id={p.id} className="sc-section">
                                    <h2>{doc.title}</h2>
                                    <p className="sc-policy-date">Last updated {doc.updated}</p>
                                    <p>{doc.intro}</p>
                                    {doc.sections.map(s => (
                                        <div key={s.heading} className="sc-policy-part">
                                            <h3>{s.heading}</h3>
                                            {s.body.map(copy => <p key={copy.slice(0, 40)}>{copy}</p>)}
                                            {s.list && <ul>{s.list.map(item => <li key={item.slice(0, 40)}>{item}</li>)}</ul>}
                                        </div>
                                    ))}
                                </section>
                            )
                        })}
                        <p>Questions about any of these policies: <a href="mailto:support@lighthealth.co">support@lighthealth.co</a></p>
                    </div>
                </div>
            </div>
        </PageShell>
    )
}

export default PolicyPage

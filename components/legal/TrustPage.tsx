import React from 'react'
import { LegalLayout } from './LegalLayout'
import { panels, registration, subprocessors, trustContact, trustIntro, type Status } from '@/lib/trust'

/**
 * Trust centre.
 *
 * Reads as a list of controls with a plain state against each: in place, not in
 * place, or partial. Anything we cannot evidence today says so. The point of
 * the page is that a prospective client can see the gaps without asking.
 */

const mark: Record<Status, { glyph: string; label: string; className: string }> = {
  yes: { glyph: '●', label: 'In place', className: 'text-[color:var(--home-accent)]' },
  open: { glyph: '◐', label: 'Partial', className: 'text-[color:var(--home-muted)]' },
  no: { glyph: '○', label: 'Not in place', className: 'text-[color:var(--home-muted)]' },
}

export const TrustPage: React.FC = () => {
  return (
    <LegalLayout title="Trust Center" updated="4 December 2026" draft={false}>
      {trustIntro.map((t) => (
        <p key={t}>{t}</p>
      ))}

      <div className="!mt-6 border-l-2 border-[color:var(--home-accent)] bg-[color:var(--home-highlight)] px-5 py-4">
        <p className="!mt-0 text-[12px] uppercase tracking-[0.08em] text-[color:var(--home-muted)]">
          {registration.name}
        </p>
        <p className="!mt-1 font-serif text-[1.25rem]">{registration.value}</p>
        <p className="!mt-2 text-[13px] leading-[1.6] text-[color:var(--home-muted)]">{registration.detail}</p>
      </div>

      <p>
        Questions about any of this, or a security questionnaire to fill in:{' '}
        <a href={`mailto:${trustContact.general}`}>{trustContact.general}</a>. To report a vulnerability in this site or
        anything else we run, write to <a href={`mailto:${trustContact.security}`}>{trustContact.security}</a> and we
        will acknowledge within two working days.
      </p>

      {panels.map((panel) => (
        <section key={panel.id}>
          <h2>{panel.title}</h2>
          {panel.intro && <p>{panel.intro}</p>}
          <ul className="!mt-5 !list-none !space-y-4 !pl-0">
            {panel.controls.map((c) => {
              const m = mark[c.status]
              return (
                <li key={c.name} className="flex gap-3">
                  <span className={`mt-[2px] text-[13px] ${m.className}`} title={m.label} aria-hidden="true">
                    {m.glyph}
                  </span>
                  <span>
                    <span className="font-medium">{c.name}</span>
                    <span className="sr-only"> — {m.label}.</span>
                    <span className="mt-1 block text-[13.5px] leading-[1.6] text-[color:var(--home-muted)]">
                      {c.detail}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <section>
        <h2>Subprocessors</h2>
        <p>
          Third parties that can hold data on our behalf. A row marked <em>to confirm</em> is one we have not yet
          pinned to a written agreement; it is listed rather than omitted so the list is not read as more complete than
          it is.
        </p>
        <div className="!mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[color:var(--home-rule)]">
                <th className="py-2 pr-4 font-medium">Company</th>
                <th className="py-2 pr-4 font-medium">Purpose</th>
                <th className="py-2 font-medium">Location</th>
              </tr>
            </thead>
            <tbody>
              {subprocessors.map((s) => (
                <tr key={s.company} className="border-b border-[color:var(--home-rule-soft)] align-top">
                  <td className="py-2.5 pr-4">
                    {s.company}
                    {!s.confirmed && (
                      <span className="mt-0.5 block text-[12px] text-[color:var(--home-accent)]">to confirm</span>
                    )}
                  </td>
                  <td className="py-2.5 pr-4 text-[color:var(--home-muted)]">{s.purpose}</td>
                  <td className="py-2.5 text-[color:var(--home-muted)]">{s.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Documents</h2>
        <p>
          Our <a href="/privacy/">Privacy Policy</a> and <a href="/terms/">Terms of Service</a> are public. A data
          processing agreement, a confidentiality agreement and a filled security questionnaire are available on
          request to <a href={`mailto:${trustContact.general}`}>{trustContact.general}</a>.
        </p>
      </section>
    </LegalLayout>
  )
}

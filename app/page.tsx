import type { Metadata } from 'next'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { teamMembers } from '@/lib/team/data'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { pageMetadata } from '@/lib/seo'

/**
 * DeepBio Homepage — minimal, single-column colophon.
 *
 * One centered measure carries everything: wordmark, a short nav, a two-line
 * statement of what DeepBio is, the people, the collaborators, and a ruled
 * footer. No hero art, no cards — the restraint is the design.
 *
 * Previous homepage: backups/homepage-2026-11-15/page.tsx
 * (git tag homepage-backup-2026-11-15).
 */

const collaborators = [
  { name: 'GNOBB', logo: '/partner_logos/clean/GNOBB.webp', h: 58 },
  { name: 'ASI School of Life', logo: '/partner_logos/clean/ASISchoolofLife.webp', h: 46 },
  { name: 'SPSB', logo: '/partner_logos/clean/SPSB.webp', h: 56 },
  { name: 'GSA Bioinformatics Internship', logo: '/partner_logos/clean/GSABioinformaticsInternship.webp', h: 50 },
  { name: 'cBLAST', logo: '/partner_logos/clean/cBLAST.webp', h: 36 },
  { name: 'One Health Lab', logo: '/partner_logos/clean/onehealthlab.webp', h: 56 },
]

// Names left off the homepage roll. Filtered here rather than deleted from
// lib/team/data.ts, which /team and the leadership list (picked by index) still use.
const HIDDEN_FROM_HOME = new Set(['Pritom Kundu', 'Tajrian Rahman', 'Nishat Mim', 'Najnin Suktara'])

// Some source photos are loose, full-length crops; zoom them so faces read at 76px.
// Each value sets the crop anchor (object-position) and zoom around the face.
// Md. Jubayer Hossain and Muhibullah Shahjahan are absent: their sources are
// full-body shots, cropped to the face by scripts/gen-thumbs.mjs instead.
const PORTRAIT_ZOOM: Record<string, string> = {
  'Nishat Mim': '!object-[48%_43%] scale-[2.2] origin-[48%_45%]',
  'Najnin Suktara': '!object-[47%_51%] scale-[2.7] origin-[47%_52%]',
}

export const metadata: Metadata = pageMetadata({
  title: 'DeepBio | Bioinformatics, Computational Biology & AI Foundation Models',
  description:
    'DeepBio applies bioinformatics, computational biology and biological foundation models from Dhaka through dry-lab training, contract analysis services and in-house R&D.',
  path: '/',
})

const armLink =
  'text-[color:var(--home-accent)] underline decoration-1 underline-offset-[3px] hover:decoration-2'

export default function HomePage() {
  // Quarter-width slots on desktop (one row of four), halves on mobile (2×2, no orphan).
  const team = teamMembers.filter((m) => !HIDDEN_FROM_HOME.has(m.name))

  return (
    <Shell>
      <Masthead />
      <main className="mx-auto w-full max-w-[36rem] px-4 text-center text-[color:var(--home-ink)] sm:px-0">

        {/* Statement */}
        <section className="text-[15px] leading-6">
          <h1 className="mb-3 mt-8 text-[17px] font-bold leading-6 [text-wrap:balance]">
            Bioinformatics, Computational Biology &amp; AI Foundation Models for Biology.
          </h1>
          <p className="mb-8 [text-wrap:pretty]">
            DeepBio is an applied computational biology company in Dhaka working across
            bioinformatics, molecular modelling and biological foundation models. We operate
            three connected arms: hands-on dry-lab <Link href="/training/" className={armLink}>training</Link>,
            reproducible analysis <Link href="/services/" className={armLink}>services</Link> for
            research groups and biotech teams, and in-house <Link href="/research/" className={armLink}>R&amp;D</Link>{' '}
            focused on high-burden health problems.
          </p>
        </section>

        {/* Team — one row of full-color portraits */}
        <section aria-labelledby="team-heading">
          <h2 id="team-heading" className="mb-4 mt-8 text-base font-bold text-[color:var(--home-ink)]">
            Team
          </h2>
          <ul className="flex flex-wrap justify-center gap-y-5">
            {team.map((m) => {
              const card = (
                <>
                  <span className="relative mx-auto block h-[76px] w-[76px] overflow-hidden rounded-full bg-white ring-1 ring-[color:var(--home-rule-soft)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:ring-2 group-hover:ring-[color:var(--home-accent)]">
                    <Image
                      src={m.image}
                      alt=""
                      fill
                      sizes="152px"
                      unoptimized
                      className={`object-cover object-top ${PORTRAIT_ZOOM[m.name] ?? ''}`}
                    />
                  </span>
                  <span className="mt-2 block text-[13px] font-medium leading-[1.25] text-[color:var(--home-ink)] [text-wrap:balance] transition-colors group-hover:text-[color:var(--home-accent)]">
                    {m.name}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-[1.3] text-[color:var(--home-muted)] [text-wrap:balance]">
                    {m.role}
                  </span>
                </>
              )
              return (
                <li key={m.name} className="w-1/2 px-1 sm:w-1/4">
                  {m.linkedin ? (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name}, ${m.role} — LinkedIn`}
                      className="group block"
                    >
                      {card}
                    </a>
                  ) : (
                    <div className="group block">
                      {card}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        {/* Collaborators */}
        <section aria-labelledby="collab-heading">
          <h2 id="collab-heading" className="mb-4 mt-10 text-base font-bold text-[color:var(--home-ink)]">
            Collaborators
          </h2>
          <ul className="grid grid-cols-3 items-center gap-x-6 gap-y-3">
            {collaborators.map((c) => (
              <li key={c.name} className="logo-tile flex h-[60px] items-center justify-center px-2">
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={200}
                  height={100}
                  sizes="(max-width: 640px) 40vw, 320px"
                  unoptimized
                  style={{ maxHeight: c.h }}
                  className="h-auto w-auto max-w-full object-contain"
                />
              </li>
            ))}
            {/* Official NVIDIA badge, unmodified; centred under the grid and
                linked to the announcement, which states what membership means. */}
            <li className="col-start-2 flex h-[60px] items-center justify-center">
              <Link href="/blog/nvidia-inception-program/" className="transition-opacity hover:opacity-80">
                <Image
                  src="/blog/nvidia-inception-program-badge.svg"
                  alt="NVIDIA Inception Program member badge"
                  width={139}
                  height={60}
                  unoptimized
                />
              </Link>
            </li>
          </ul>
        </section>
      </main>
      <Colophon />
    </Shell>
  )
}

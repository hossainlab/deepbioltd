/**
 * Trust centre content.
 *
 * Kept as data so the page, and anything else that needs to state our security
 * posture, read from one source. Every claim here must be something DeepBio can
 * evidence if asked: an item we cannot evidence yet carries `confirm`, which
 * renders as an explicit open question rather than quietly reading as a fact.
 *
 * Certifications we do not hold are stated as not held. A trust centre that
 * implies an audit nobody has run is worse than no trust centre.
 */

export type Status = 'yes' | 'no' | 'open'

export interface Control {
  name: string
  status: Status
  detail: string
}

export interface Panel {
  id: string
  title: string
  intro?: string
  controls: Control[]
}

export interface Subprocessor {
  company: string
  purpose: string
  location: string
  /** Unset when the arrangement still needs confirming. */
  confirmed?: boolean
}

export const trustUpdated = '2026-12-04'

/**
 * Statutory registration. This is what a counterparty can check against the
 * public register, and it is what we have instead of a security certification:
 * proof the company exists and is compliant, not proof an auditor reviewed our
 * controls. The two are different claims and this page keeps them apart.
 *
 * Tax and trade-licence identifiers are deliberately not published here; they
 * go in contracts and invoices, where they belong.
 */
export const registration = {
  name: 'RJSC registration',
  value: 'C-202963/2025',
  detail:
    'DeepBio Limited, incorporated with the Registrar of Joint Stock Companies and Firms (RJSC), Bangladesh.',
}

export const trustIntro = [
  'DeepBio Limited is a computational biology research company in Dhaka, Bangladesh. We work with client and collaborator research data — sequences, structures, assay results, and occasionally data derived from human subjects — and this page says plainly how that data is handled, what we have in place, and what we do not.',
  'DeepBio Limited is incorporated in Bangladesh under RJSC registration C-202963/2025. The panels below name each control we operate, whether it is in place today, and who to ask about it. Where something is partial, it says so.',
]

export const panels: Panel[] = [
  {
    id: 'registration',
    title: 'Registration',
    intro: 'Who we are on paper, and the terms that govern work involving personal or human-subject data.',
    controls: [
      {
        name: 'Company registration',
        status: 'yes',
        detail: `${registration.detail} Registration number ${registration.value}.`,
      },
      {
        name: 'HIPAA / GDPR alignment',
        status: 'open',
        detail:
          'Work involving personal or human-subject data is handled under the terms of the specific agreement for that project. Ask us for the terms that would apply to yours.',
      },
      {
        name: 'Institutional ethics approval',
        status: 'open',
        detail:
          'We work on data collected under a partner institution’s own ethics approval; we do not hold approvals ourselves. The approving body is named in each project agreement.',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data handling',
    controls: [
      {
        name: 'Encryption in transit',
        status: 'yes',
        detail: 'HTTPS everywhere on this site, and SSH or HTTPS for every data transfer.',
      },
      {
        name: 'Encryption at rest',
        status: 'open',
        detail: 'In place on managed cloud storage. Disk encryption on our own machines is being rolled out.',
      },
      {
        name: 'Data minimisation',
        status: 'yes',
        detail:
          'We ask for the smallest dataset that answers the question, and we prefer de-identified data wherever the analysis permits it.',
      },
      {
        name: 'Deletion on request',
        status: 'yes',
        detail:
          'Client data is deleted at the end of a project, or sooner on request, along with derived intermediates. Published results and code are excluded.',
      },
      {
        name: 'Retention schedule',
        status: 'open',
        detail: 'Set per project agreement. We do not yet publish one standard period across all work.',
      },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    controls: [
      {
        name: 'Website hosting',
        status: 'yes',
        detail: 'This site is a static build served by Netlify, behind Cloudflare. It holds no client data.',
      },
      {
        name: 'Source control',
        status: 'yes',
        detail: 'Code lives in private GitHub repositories; the public ones are published deliberately.',
      },
      {
        name: 'Compute environment',
        status: 'open',
        detail:
          'Analyses run on our own workstations and on rented GPU capacity. The provider for a given project is named in that project’s agreement.',
      },
      {
        name: 'Backups',
        status: 'open',
        detail: 'Code and manuscripts are backed up continuously. A tested restore procedure for research data is in progress.',
      },
    ],
  },
  {
    id: 'access',
    title: 'Access and people',
    controls: [
      {
        name: 'Least privilege',
        status: 'yes',
        detail: 'Access to a project is limited to the people working on it, and removed when they stop.',
      },
      { name: 'Two-factor authentication', status: 'yes', detail: 'Required on GitHub, hosting and email accounts.' },
      {
        name: 'Confidentiality agreements',
        status: 'yes',
        detail: 'Everyone working on client data — staff, students and mentors — is under a confidentiality agreement.',
      },
      {
        name: 'Security training',
        status: 'open',
        detail: 'Onboarding covers handling of research data. There is no formal recurring training programme yet.',
      },
    ],
  },
  {
    id: 'software',
    title: 'Software practice',
    controls: [
      { name: 'Code review', status: 'yes', detail: 'Changes to anything that touches client data are reviewed before merge.' },
      {
        name: 'Dependency updates',
        status: 'yes',
        detail: 'Automated alerts on our repositories; security updates are applied when they land.',
      },
      {
        name: 'Reproducibility',
        status: 'yes',
        detail: 'Analyses are version-controlled and run from pinned environments, so a result can be regenerated from its inputs.',
      },
    ],
  },
]

/**
 * Third parties that can hold data on our behalf. Anything unconfirmed is shown
 * as such rather than omitted, because an incomplete list read as complete is
 * the failure mode that matters here.
 */
export const subprocessors: Subprocessor[] = [
  { company: 'Netlify', purpose: 'Website hosting and build logs', location: 'Global', confirmed: true },
  { company: 'Cloudflare', purpose: 'DNS and content delivery', location: 'Global', confirmed: true },
  { company: 'GitHub', purpose: 'Source control and issue tracking', location: 'Global', confirmed: true },
  { company: 'Google Workspace', purpose: 'Email, documents and calendars', location: 'Global' },
  { company: 'GPU compute provider', purpose: 'Model training and large analyses', location: 'Per project' },
]

export const trustContact = {
  general: 'info@deepbioltd.com',
  /** Vulnerability reports. Point this at a dedicated address once it exists. */
  security: 'info@deepbioltd.com',
}

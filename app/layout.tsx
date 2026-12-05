import type { Metadata } from 'next'
import { Inter, IBM_Plex_Mono, Newsreader } from 'next/font/google'
import './globals.css'
import ScrollHandler from '@/components/ScrollHandler'

// One family for the whole interface. Inter is a neutral, highly legible
// grotesque built for screens, so long reading lists stay clean at small sizes.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

// A display serif, used for headlines on the blog and nowhere else. The
// interface stays Inter; long-form writing gets a face built for reading.
const serif = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  style: ['normal', 'italic'],
  // Blog-only face: don't preload it on every page. The browser still fetches
  // it as soon as a blog headline asks for it.
  preload: false,
})

// Mono is reserved for numbers, units and axis labels — never interface chrome.
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
  // Used only for figures on detail pages; keep it out of the preload list so
  // the body face (Inter) is the only font competing with the first paint.
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://deepbioltd.com'),
  title: 'DeepBio | Bioinformatics, Computational Biology & AI Foundation Models',
  description: 'DeepBio applies bioinformatics, computational biology and biological foundation models through dry-lab training, contract analysis services and in-house R&D.',
  keywords: ['Bioinformatics', 'Computational Biology', 'Biological Foundation Models', 'AI for Biology', 'Scientific Discovery', 'DeepBio Limited'],
  authors: [{ name: 'DeepBio Limited' }],
  creator: 'DeepBio Limited',
  publisher: 'DeepBio Limited',
  robots: 'index, follow',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://deepbioltd.com',
    siteName: 'DeepBio Limited',
    title: 'DeepBio | Bioinformatics, Computational Biology & AI Foundation Models',
    description: 'DeepBio applies bioinformatics, computational biology and biological foundation models through dry-lab training, contract analysis services and in-house R&D.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'DeepBio - Bioinformatics, Computational Biology & AI Foundation Models',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    site: '@deepbioltd',
    creator: '@deepbioltd',
    title: 'DeepBio | Bioinformatics, Computational Biology & AI Foundation Models',
    description: 'DeepBio applies bioinformatics, computational biology and biological foundation models through dry-lab training, contract analysis services and in-house R&D.',
    images: ['/opengraph-image'],
  },

  // No canonical here on purpose: pages inherit this object, so a canonical
  // set at the root would point every route at the homepage. Each page sets its
  // own through pageMetadata() in lib/seo.ts.

  other: {
    'theme-color': '#071A2C',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${serif.variable} ${mono.variable}`}
      // The theme script below sets data-home-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Apply a saved dark theme before first paint, so dark-mode readers
            never see a flash of the light page. Shell.tsx owns the toggle. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('deepbio-home-theme')==='dark')document.documentElement.dataset.homeTheme='dark'}catch(e){}`,
          }}
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "DeepBio Limited",
              "url": "https://deepbioltd.com",
              "logo": "https://deepbioltd.com/logo.png",
              "description": "Applied computational biology company utilizing bioinformatics, computational biology and biological foundation models through training, contract services and R&D.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Dhaka",
                "addressCountry": "BD"
              },
              "sameAs": [
                "https://www.linkedin.com/company/deepbioltd/",
                "https://twitter.com/deepbioltd",
                "https://github.com/deepbio-lab"
              ]
            })
          }}
        />
      </head>
      <body className="font-sans bg-paper text-ink antialiased overflow-x-clip">
        <div className="relative min-h-screen overflow-x-clip">
          <ScrollHandler />
          {children}
        </div>
      </body>
    </html>
  )
}

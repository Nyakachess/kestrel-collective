import type { Metadata, Viewport } from 'next'
import './globals.css'
import { SITE_URL } from '@/lib/site'

const TITLE = 'Kestrel Contributors'
const DESCRIPTION =
  'Curated open-source tickets, scored evidence and verifiable credentials for learners and staff.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
    images: ['/kestrel-logo.png'],
  },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION, images: ['/kestrel-logo.png'] },
}

export const viewport: Viewport = {
  themeColor: '#f7f9f9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600&display=swap"
        />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

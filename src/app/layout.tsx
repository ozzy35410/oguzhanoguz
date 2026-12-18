import { type Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import Script from 'next/script'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX'
const portrait = {
  url: 'https://oguzhanoguz.vercel.app/og-image.jpg?v=graduation',
  width: 485,
  height: 474,
  type: 'image/jpeg',
  alt: 'Oguzhan Oguz at graduation',
}

export const metadata: Metadata = {
  title: {
    template: '%s - Oguzhan Oguz',
    default:
      'Oguzhan Oguz - Multimedia Engineer',
  },
  description:
    'I\'m Oguzhan Oguz, studying Information and Network Engineering master\'s program at KTH Royal Institute of Technology. I\'m interested in image processing, video processing, audio processing, signal processing and AI automation.',
  openGraph: {
    title: 'Oguzhan Oguz - Multimedia Engineer',
    description: 'I\'m Oguzhan Oguz, studying Information and Network Engineering master\'s program at KTH Royal Institute of Technology. I\'m interested in image processing, video processing, audio processing, signal processing and AI automation.',
    url: 'https://oguzhanoguz.vercel.app',
    siteName: 'Oguzhan Oguz',
    images: [portrait],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Oguzhan Oguz - Multimedia Engineer',
    description: 'I\'m Oguzhan Oguz, studying Information and Network Engineering master\'s program at KTH Royal Institute of Technology. I\'m interested in image processing, video processing, audio processing, signal processing and AI automation.',
    images: [portrait],
  },
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}

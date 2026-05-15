import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ulumudin Salsabila - Frontend Engineer | Enterprise Dashboard Developer',
  description: 'Frontend Engineer specializing in enterprise dashboards and operational systems. 5+ years experience with React.js, Next.js, and TypeScript. Building scalable frontend solutions for healthcare, government, and business platforms.',
  keywords: 'Frontend Developer Indonesia, React.js Developer, Next.js Engineer, Enterprise Dashboard Developer, TypeScript Developer, Healthcare Systems, Government Digital Services',
  authors: [{ name: 'Ulumudin Salsabila' }],
  openGraph: {
    title: 'Ulumudin Salsabila - Frontend Engineer',
    description: 'Building Scalable Frontend Systems for Enterprise & Operational Platforms',
    url: 'https://ulumudin.vercel.com',
    siteName: 'Ulumudin Salsabila Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ulumudin Salsabila - Frontend Engineer',
    description: 'Building Scalable Frontend Systems for Enterprise & Operational Platforms',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

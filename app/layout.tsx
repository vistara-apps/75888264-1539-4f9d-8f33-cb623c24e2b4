import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SavvyJar - Visual Crypto Savings Co-pilot',
  description: 'Your visual crypto savings co-pilot. Automate goal-based savings, earn yield, and gamify your saving experience within the Base ecosystem.',
  keywords: ['crypto', 'savings', 'yield', 'Base', 'DeFi', 'wallet'],
  authors: [{ name: 'SavvyJar Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}


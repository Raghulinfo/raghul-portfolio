import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'A. Raghul - Full Stack & AI Developer',
  description: 'Portfolio of A. Raghul - Full Stack Developer specializing in Cloud, AI Automation, Next.js, Firebase, Supabase',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Domain Squatting Protector — Stop Registrar Squatting',
  description: 'Monitor domain searches and register variations before registrars can squat them. Protect your brand for $29/mo.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="57d35fa6-ab7b-4617-893e-a5d9fee7c9b8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title:       'Rolando B. Melgar Jr. — Portfolio',
  description: 'Full-stack developer specializing in C#, ASP.NET, and modern web technologies. Based in Mati City, Davao Oriental.',
  keywords:    ['ASP.NET', 'C#', 'Next.js', 'Web Developer', 'Davao Oriental'],
  authors:     [{ name: 'Rolando B. Melgar Jr.' }],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  )
}

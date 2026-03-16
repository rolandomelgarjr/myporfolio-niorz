'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github, Globe, Monitor } from 'lucide-react'

const projects = [
  {
    title:       'Portfolio Website',
    description: 'Personal portfolio built with ASP.NET Web Forms and plain CSS — responsive, animated, and tab-strip navigation with scroll-spy.',
    tags:        ['ASP.NET', 'C#', 'CSS', 'JavaScript'],
    category:    'Web',
    github:      '#',
    demo:        '#',
    headerGradient: 'linear-gradient(to right, #3b82f6, #22d3ee)',
    shadowColor:    'rgba(59,130,246,0.25)',
  },
  {
    title:       'Next.js Portfolio',
    description: 'Modern rebuild of my portfolio using Next.js 15, TailwindCSS, ShadCN UI, and Supabase for contact form persistence.',
    tags:        ['Next.js', 'TypeScript', 'TailwindCSS', 'Supabase'],
    category:    'Web',
    github:      '#',
    demo:        '#',
    headerGradient: 'linear-gradient(to right, #6366f1, #60a5fa)',
    shadowColor:    'rgba(99,102,241,0.25)',
  },
  {
    title:       'Inventory Management System',
    description: 'Desktop application for managing stock, purchases, and sales reports, built with C# Windows Forms and SQL Server.',
    tags:        ['C#', 'WinForms', 'SQL Server'],
    category:    'Desktop',
    github:      '#',
    demo:        null,
    headerGradient: 'linear-gradient(to right, #8b5cf6, #c084fc)',
    shadowColor:    'rgba(139,92,246,0.25)',
  },
  {
    title:       'Student Information System',
    description: 'ASP.NET MVC web app for managing student records, grades, and enrollment with role-based access control.',
    tags:        ['ASP.NET MVC', 'C#', 'SQL Server', 'Bootstrap'],
    category:    'Web',
    github:      '#',
    demo:        '#',
    headerGradient: 'linear-gradient(to right, #0ea5e9, #60a5fa)',
    shadowColor:    'rgba(14,165,233,0.25)',
  },
  {
    title:       'Point of Sale System',
    description: 'Windows Forms POS system supporting barcode scanning, receipt printing, and daily sales reports.',
    tags:        ['C#', 'WinForms', 'SQL Server'],
    category:    'Desktop',
    github:      '#',
    demo:        null,
    headerGradient: 'linear-gradient(to right, #10b981, #2dd4bf)',
    shadowColor:    'rgba(16,185,129,0.25)',
  },
  {
    title:       'Task Management App',
    description: 'Lightweight task tracker with drag-and-drop Kanban board, built as an ASP.NET Web Forms application.',
    tags:        ['ASP.NET', 'C#', 'JavaScript', 'CSS'],
    category:    'Web',
    github:      '#',
    demo:        '#',
    headerGradient: 'linear-gradient(to right, #f59e0b, #fb923c)',
    shadowColor:    'rgba(245,158,11,0.25)',
  },
]

const filters = ['All', 'Web', 'Desktop']

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f8faff 0%, #f1f4fd 50%, #f8faff 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-40 blur-3xl"
        style={{ background: '#bfdbfe' }} />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-30 blur-3xl"
        style={{ background: '#a5f3fc' }} />

      <div className="container mx-auto px-7 relative">
        {/* Section heading */}
        <div className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-500 mb-3">What I&apos;ve Built</p>
          <h2
            className="text-5xl font-extrabold text-slate-900 mb-3 leading-tight"
            style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif', letterSpacing: '-0.03em' }}
          >
            My <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-0.5 rounded" style={{ background: 'linear-gradient(to right, transparent, #60a5fa)' }} />
            <div className="w-3 h-3 rounded-full shadow-md" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', boxShadow: '0 4px 12px rgba(59,130,246,0.4)' }} />
            <div className="w-8 h-0.5 rounded" style={{ background: 'linear-gradient(to left, transparent, #60a5fa)' }} />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 mb-12">
          {filters.map(label => {
            const isActive = active === label
            return (
              <button
                key={label}
                onClick={() => setActive(label)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-base font-semibold border transition-all duration-200"
                style={isActive ? {
                  background: 'linear-gradient(to right, #2563eb, #06b6d4)',
                  color: '#fff',
                  border: 'transparent',
                  boxShadow: '0 8px 24px rgba(37,99,235,0.35)',
                } : {
                  background: '#fff',
                  color: '#475569',
                  border: '1px solid #e2e8f0',
                }}
              >
                {label === 'Web'     && <Globe    className="w-4 h-4" />}
                {label === 'Desktop' && <Monitor  className="w-4 h-4" />}
                {label}
              </button>
            )
          })}
        </div>

        {/* Project cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map(p => (
            <div
              key={p.title}
              className="bg-white rounded-2xl overflow-hidden border border-white/80 flex flex-col transition-all duration-300 hover:-translate-y-1"
              style={{
                boxShadow: `0 8px 30px ${p.shadowColor}, 0 2px 8px rgba(0,0,0,0.06)`,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  `0 16px 40px ${p.shadowColor}, 0 4px 16px rgba(0,0,0,0.08)`
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  `0 8px 30px ${p.shadowColor}, 0 2px 8px rgba(0,0,0,0.06)`
              }}
            >
              {/* Gradient card header */}
              <div
                className="p-5 flex items-center justify-between"
                style={{ background: p.headerGradient }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                    {p.category === 'Web'
                      ? <Globe    className="w-5 h-5 text-white" />
                      : <Monitor  className="w-5 h-5 text-white" />
                    }
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.85)' }}>
                    {p.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={p.github}
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                    style={{ background: 'rgba(255,255,255,0.2)' }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.35)'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.2)'}
                  >
                    <Github className="w-4 h-4 text-white" />
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      aria-label="Live demo"
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                      style={{ background: 'rgba(255,255,255,0.2)' }}
                      onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.35)'}
                      onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.2)'}
                    >
                      <ExternalLink className="w-4 h-4 text-white" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="font-bold text-slate-800 text-lg leading-snug mb-2"
                  style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
                >
                  {p.title}
                </h3>
                <p className="text-slate-500 text-base leading-relaxed mb-5 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map(t => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="text-xs px-3 py-1 bg-slate-100 text-slate-600 border-0 font-semibold hover:bg-slate-200 transition-colors"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

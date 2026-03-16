'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const tabs = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [active,   setActive]   = useState('home')
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]')

    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const navH    = 56
      const scrollY = window.scrollY

      let current = sections[0]?.id ?? 'home'
      sections.forEach(s => {
        if (s.getBoundingClientRect().top <= navH + 10) current = s.id
      })

      const atBottom = window.innerHeight + scrollY >= document.body.offsetHeight - 8
      if (atBottom && sections.length) current = sections[sections.length - 1].id

      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string, sectionId: string) => {
    const el = document.querySelector(href)
    if (!el) return
    setActive(sectionId)
    setOpen(false)
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 56, behavior: 'smooth' })
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-14 flex items-stretch transition-all duration-300',
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.5)]'
          : 'bg-slate-900 shadow-[0_2px_12px_rgba(0,0,0,0.3)]'
      )}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-6 border-r border-white/10 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-sm">
          <span className="text-white font-black text-xs">R</span>
        </div>
        <span
          className="text-white font-black text-lg tracking-tight"
          style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
        >
          MyPortfolio
        </span>
      </div>

      {/* Tabs — desktop */}
      <nav className="hidden md:flex items-stretch ml-auto">
        {tabs.map(tab => {
          const id       = tab.href.slice(1)
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => scrollTo(tab.href, id)}
              className={cn(
                'relative flex items-center px-5 text-base font-semibold border-r border-white/[0.06] transition-colors duration-200',
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
              )}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_8px_#3b82f6]" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Hamburger — mobile */}
      <button
        className="md:hidden ml-auto px-5 flex flex-col justify-center gap-1.5"
        onClick={() => setOpen(o => !o)}
        aria-label="Menu"
      >
        <span className={cn('block w-5 h-0.5 rounded transition-all duration-200', open ? 'bg-blue-400 rotate-45 translate-y-2' : 'bg-slate-400')} />
        <span className={cn('block w-5 h-0.5 bg-slate-400 rounded transition-all duration-200', open && 'opacity-0')} />
        <span className={cn('block w-5 h-0.5 rounded transition-all duration-200', open ? 'bg-blue-400 -rotate-45 -translate-y-2' : 'bg-slate-400')} />
      </button>

      {/* Mobile drawer */}
      {open && (
        <div className="absolute top-14 left-0 right-0 bg-slate-900/98 backdrop-blur-md border-b border-white/10 flex flex-col shadow-xl md:hidden z-50">
          {tabs.map(tab => {
            const id       = tab.href.slice(1)
            const isActive = active === id
            return (
              <button
                key={id}
                onClick={() => scrollTo(tab.href, id)}
                className={cn(
                  'px-6 py-4 text-base font-semibold text-left border-b border-white/5 transition-colors duration-200',
                  isActive
                    ? 'text-white bg-white/5 border-l-2 border-l-blue-500 pl-5'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      )}
    </header>
  )
}

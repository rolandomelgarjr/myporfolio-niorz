'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

const roles = [
  'Web Developer',
  'ASP.NET Developer',
  'Desktop App Developer',
  'UI / UX Enthusiast',
  'Problem Solver',
]

const quickStats = [
  { number: '3+',  label: 'Years Exp.' },
  { number: '20+', label: 'Projects'   },
  { number: '10+', label: 'Clients'    },
]

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIdx,   setRoleIdx]   = useState(0)
  const [charIdx,   setCharIdx]   = useState(0)
  const [deleting,  setDeleting]  = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800)
        } else {
          setCharIdx(c => c + 1)
        }
      } else {
        setDisplayed(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setCharIdx(0)
          setRoleIdx(r => (r + 1) % roles.length)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, deleting ? 60 : 100)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx])

  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 56, behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-14"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}
    >
      {/* Background dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize: '28px 28px' }}
      />
      {/* Glow blobs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
      {/* Subtle top border accent */}
      <div className="absolute top-14 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="container mx-auto px-7 flex flex-col-reverse md:flex-row items-center gap-16 relative z-10 py-20">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 text-blue-300 text-sm font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
            Available for hire
          </div>

          {/* Name */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-4"
            style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif', letterSpacing: '-0.03em' }}
          >
            Rolando B.<br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Melgar Jr.
            </span>
          </h1>

          {/* Typewriter */}
          <p className="text-slate-300 text-xl sm:text-2xl font-medium mb-5 min-h-[2rem]">
            {displayed}
            <span className="inline-block w-0.5 h-6 bg-blue-400 align-text-bottom ml-0.5 animate-[blink_0.7s_step-end_infinite]" />
          </p>

          {/* Desc */}
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto md:mx-0 mb-10">
            I build clean, functional, and user-friendly digital experiences.
            Based in Mati City, Davao Oriental — passionate about turning ideas into reality through code.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 justify-center md:justify-start flex-wrap mb-12">
            <Button
              onClick={() => scrollTo('#projects')}
              className="rounded-full px-8 py-3 text-base font-bold h-auto bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 border-0 shadow-lg shadow-blue-500/30"
            >
              View My Work
            </Button>
            <button
              onClick={() => scrollTo('#contact')}
              className="rounded-full px-8 py-3 text-base font-bold border border-white/30 text-white hover:bg-white/10 hover:border-white/60 transition-all duration-200"
            >
              Hire Me
            </button>
          </div>

          {/* Quick stats */}
          <div className="flex gap-8 justify-center md:justify-start">
            {quickStats.map((s, i) => (
              <div key={s.label} className="text-center md:text-left">
                <div className="text-2xl font-black text-white">{s.number}</div>
                <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{s.label}</div>
                {i < quickStats.length - 1 && (
                  <div className="hidden md:block absolute mt-[-2rem] ml-[5.5rem] w-px h-8 bg-white/10" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div className="shrink-0 relative">
          <div className="absolute inset-[-20px] rounded-full border border-blue-500/20 animate-spin" style={{ animationDuration: '16s' }} />
          <div className="absolute inset-[-40px] rounded-full border border-cyan-500/10 animate-spin" style={{ animationDuration: '24s', animationDirection: 'reverse' }} />
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-600/20 blur-xl" />
          <div
            className="w-72 h-72 lg:w-80 lg:h-80 rounded-full p-[4px] shadow-[0_0_80px_rgba(37,99,235,0.5)] relative"
            style={{
              background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
              animation: 'float 4s ease-in-out infinite',
            }}
          >
            <Image
              src="/niorz.png"
              alt="Rolando B. Melgar Jr."
              width={320}
              height={320}
              className="w-full h-full rounded-full object-cover object-top border-4 border-slate-900"
              priority
            />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 text-xs uppercase tracking-[2px]">
        Scroll
        <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center pt-1.5">
          <span className="w-1 h-2 rounded-full bg-blue-500 animate-bounce" />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%,100%{transform:translateY(0)}
          50%{transform:translateY(-14px)}
        }
        @keyframes blink {
          0%,100%{opacity:1} 50%{opacity:0}
        }
      `}</style>
    </section>
  )
}

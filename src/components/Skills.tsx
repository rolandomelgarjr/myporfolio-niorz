'use client'

import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'

const categories = [
  {
    title: 'Languages',
    icon: '⌨️',
    skills: [
      { name: 'C#',         level: 90 },
      { name: 'HTML / CSS', level: 88 },
      { name: 'SQL',        level: 82 },
      { name: 'JavaScript', level: 78 },
      { name: 'TypeScript', level: 65 },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    icon: '🧩',
    skills: [
      { name: 'ASP.NET Web Forms', level: 88 },
      { name: 'Bootstrap',        level: 80 },
      { name: 'ASP.NET MVC',      level: 75 },
      { name: 'TailwindCSS',      level: 72 },
      { name: 'Next.js',          level: 60 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    skills: [
      { name: 'Visual Studio', level: 92 },
      { name: 'SQL Server',    level: 80 },
      { name: 'Git / GitHub',  level: 75 },
      { name: 'IIS',           level: 70 },
      { name: 'Supabase',      level: 60 },
    ],
  },
]

const tags = [
  'C#', 'ASP.NET', 'Next.js', 'TypeScript', 'JavaScript',
  'TailwindCSS', 'Bootstrap', 'SQL Server', 'Supabase',
  'Git', 'Visual Studio', 'IIS', 'REST API', 'MVC',
]

function SkillRow({
  name, level, delay,
}: {
  name: string; level: number; delay: number
}) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTimeout(() => setWidth(level), delay); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [level, delay])

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-semibold text-slate-700">{name}</span>
        <span className="text-sm font-bold text-blue-600">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, background: 'linear-gradient(to right, #2563eb, #06b6d4)' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f8faff 0%, #f1f4fd 50%, #f8faff 100%)' }}
    >
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-100 opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-violet-100 opacity-40 blur-3xl" />

      <div className="container mx-auto px-7 relative">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-500 mb-3">What I bring to the table</p>
          <h2
            className="text-5xl font-extrabold text-slate-900 mb-3 leading-tight"
            style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif', letterSpacing: '-0.03em' }}
          >
            My <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-400 rounded" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow-md shadow-blue-200" />
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-blue-400 rounded" />
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-7 mb-14">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="bg-white rounded-2xl p-7 border border-slate-100 shadow-lg shadow-blue-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0" style={{ background: 'linear-gradient(135deg, #2563eb, #06b6d4)' }}>
                  {cat.icon}
                </div>
                <h3
                  className="text-sm font-bold text-slate-800 uppercase tracking-widest"
                  style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {cat.skills.map((s, i) => (
                  <SkillRow
                    key={s.name}
                    name={s.name}
                    level={s.level}
                    delay={i * 100}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-2">
            {tags.map(t => (
              <Badge
                key={t}
                variant="secondary"
                className="text-sm px-4 py-1.5 bg-white border border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 cursor-default font-medium"
              >
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { Github, Linkedin, Mail } from 'lucide-react'

const socials = [
  { icon: Github,   href: '#',                          label: 'GitHub'  },
  { icon: Linkedin, href: '#',                          label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:megland.7792@gmail.com', label: 'Email'  },
]

const links = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-900 text-slate-400 pt-12 pb-8 border-t border-white/10">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      {/* Blob */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 rounded-full bg-blue-600/5 blur-3xl" />

      <div className="container mx-auto px-7 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-sm">
              <span className="text-white font-black text-sm">R</span>
            </div>
            <div>
              <span
                className="text-white font-black text-lg tracking-tight block"
                style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
              >
                MyPortfolio
              </span>
              <span className="text-slate-500 text-xs">Rolando B. Melgar Jr.</span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold uppercase tracking-widest">
            {links.map(l => (
              <a key={l.label} href={l.href} className="hover:text-white transition-colors duration-200">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center hover:border-blue-500/60 hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-6" />

        <p className="text-center text-sm text-slate-600">
          © {new Date().getFullYear()} <span className="text-slate-500 font-medium">Rolando B. Melgar Jr.</span> — All rights reserved.
        </p>
      </div>
    </footer>
  )
}

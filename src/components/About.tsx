import { Mail, Phone, MapPin, CheckCircle, User, Briefcase, Award, Code2 } from 'lucide-react'

const stats = [
  { number: '3+',  label: 'Years Experience',   icon: Briefcase, color: 'from-blue-500 to-cyan-400',    glow: 'shadow-blue-200'   },
  { number: '20+', label: 'Projects Completed',  icon: Code2,     color: 'from-violet-500 to-purple-400', glow: 'shadow-violet-200' },
  { number: '10+', label: 'Happy Clients',        icon: User,      color: 'from-emerald-500 to-teal-400',  glow: 'shadow-emerald-200'},
  { number: '5+',  label: 'Certifications',       icon: Award,     color: 'from-amber-500 to-orange-400',  glow: 'shadow-amber-200'  },
]

const info = [
  { label: 'Name',      value: 'Rolando B. Melgar Jr.'     },
  { label: 'Email',     value: 'megland.7792@gmail.com'    },
  { label: 'Phone',     value: '+63 906 093 7166'          },
  { label: 'Location',  value: 'Mati City, Davao Oriental' },
  { label: 'ZIP',       value: '8200'                      },
  { label: 'Available', value: 'Yes, for projects', green: true },
]

const SectionHeading = ({ eyebrow, title, highlight }: { eyebrow: string; title: string; highlight: string }) => (
  <div className="text-center mb-14">
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-500 mb-3">{eyebrow}</p>
    <h2
      className="text-5xl font-extrabold text-slate-900 mb-3 leading-tight"
      style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif', letterSpacing: '-0.03em' }}
    >
      {title} <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">{highlight}</span>
    </h2>
    <div className="flex items-center justify-center gap-2">
      <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-400 rounded" />
      <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow-md shadow-blue-200" />
      <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-blue-400 rounded" />
    </div>
  </div>
)

export default function About() {
  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #ffffff 0%, #f0f7ff 50%, #ffffff 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-100 opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-100 opacity-40 blur-3xl" />

      <div className="container mx-auto px-7 relative">
        <SectionHeading eyebrow="Who I Am" title="About" highlight="Me" />

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {stats.map(s => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className={`bg-white rounded-2xl p-6 shadow-lg ${s.glow} border border-white/80 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center group`}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-4xl font-black text-slate-900 leading-none mb-1">{s.number}</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{s.label}</p>
              </div>
            )
          })}
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-100 border border-white/80">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-sm">
                <User className="w-5 h-5 text-white" />
              </div>
              <h3
                className="text-base font-bold text-slate-800 uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
              >
                Biography
              </h3>
            </div>
            <p className="text-slate-500 text-base leading-relaxed mb-4">
              Hi! I&apos;m <strong className="text-slate-800">Rolando B. Melgar Jr.</strong>, a passionate developer
              with a love for creating elegant solutions to complex problems. I specialize in web and
              desktop application development using C# and ASP.NET.
            </p>
            <p className="text-slate-500 text-base leading-relaxed mb-6">
              When I&apos;m not coding, you can find me exploring new technologies or sharpening my
              skills through personal projects. I&apos;m currently based in Mati City, Davao Oriental, Philippines.
            </p>

            <div className="flex gap-4 flex-wrap text-base pt-4 border-t border-slate-100">
              <a href="mailto:megland.7792@gmail.com" className="flex items-center gap-2 text-blue-600 hover:underline font-medium">
                <Mail className="w-4 h-4" /> megland.7792@gmail.com
              </a>
              <a href="tel:+639060937166" className="flex items-center gap-2 text-blue-600 hover:underline font-medium">
                <Phone className="w-4 h-4" /> +63 906 093 7166
              </a>
              <span className="flex items-center gap-2 text-slate-500 font-medium">
                <MapPin className="w-4 h-4" /> Limatoc St., Brgy. Central, Mati City
              </span>
            </div>
          </div>

          {/* Info grid */}
          <div className="bg-white rounded-2xl p-8 shadow-lg shadow-violet-100 border border-white/80">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-400 flex items-center justify-center shadow-sm">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h3
                className="text-base font-bold text-slate-800 uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
              >
                Personal Info
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {info.map(i => (
                <div key={i.label} className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{i.label}</span>
                  <span className={`font-semibold text-base ${'green' in i && i.green ? 'text-emerald-600' : 'text-slate-800'}`}>
                    {'green' in i && i.green && <CheckCircle className="inline w-4 h-4 mr-1 text-emerald-500" />}
                    {i.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Availability banner */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
              <p className="text-xs font-bold uppercase tracking-widest mb-0.5 opacity-80">Status</p>
              <p className="text-base font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse shrink-0" />
                Open to freelance projects &amp; full-time roles
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

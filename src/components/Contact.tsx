'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react'

const contactCards = [
  {
    icon: Mail,
    label: 'Email',
    value: 'megland.7792@gmail.com',
    href: 'mailto:megland.7792@gmail.com',
    gradient: 'from-blue-500 to-cyan-400',
    glow: 'shadow-blue-200',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+63 906 093 7166',
    href: 'tel:+639060937166',
    gradient: 'from-violet-500 to-purple-400',
    glow: 'shadow-violet-200',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mati City, Davao Oriental, PH',
    href: null,
    gradient: 'from-emerald-500 to-teal-400',
    glow: 'shadow-emerald-200',
  },
]

type Status = 'idle' | 'loading' | 'success' | 'error'

const inputClass =
  'w-full text-base px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-800 placeholder:text-slate-400 transition-shadow'

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [errMsg, setErrMsg] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrMsg('')
    try {
      const res  = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err: unknown) {
      setStatus('error')
      setErrMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #ffffff 0%, #f0f7ff 50%, #ffffff 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-100 opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-cyan-100 opacity-40 blur-3xl" />

      <div className="container mx-auto px-7 relative">
        {/* Section heading */}
        <div className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-500 mb-3">Let&apos;s Connect</p>
          <h2
            className="text-5xl font-extrabold text-slate-900 mb-3 leading-tight"
            style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif', letterSpacing: '-0.03em' }}
          >
            Get In <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-400 rounded" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow-md shadow-blue-200" />
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-blue-400 rounded" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
          {/* Left — info */}
          <div className="flex flex-col gap-6">
            <p className="text-slate-500 text-base leading-relaxed">
              Have a project in mind, or just want to say hello? Feel free to reach out — I&apos;m always
              open to discussing new opportunities or collaborations.
            </p>

            {/* Contact cards */}
            {contactCards.map(({ icon: Icon, label, value, href, gradient, glow }) => (
              <div
                key={label}
                className={`bg-white rounded-2xl p-5 shadow-lg ${glow} border border-white/80 flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-sm`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-base font-semibold text-slate-800 hover:text-blue-600 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-base font-semibold text-slate-800">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200">
              <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-80">Availability</p>
              <p className="text-base font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse shrink-0" />
                Open to freelance projects &amp; full-time roles
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-2xl shadow-lg shadow-blue-100 border border-white/80 p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-200">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800"
                  style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
                >
                  Message Sent!
                </h3>
                <p className="text-slate-500 text-base">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <Button
                  variant="outline"
                  className="mt-2 text-base rounded-xl px-6"
                  onClick={() => setStatus('idle')}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-sm">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <h3
                    className="text-base font-bold text-slate-800 uppercase tracking-widest"
                    style={{ fontFamily: 'var(--font-jakarta), var(--font-inter), sans-serif' }}
                  >
                    Send a Message
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Name</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Email</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Subject</label>
                    <input name="subject" value={form.subject} onChange={handleChange} required placeholder="What's this about?" className={inputClass} />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me more..." className={`${inputClass} resize-none`} />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-600 text-base bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {errMsg}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full rounded-xl font-bold gap-2 text-base py-3 h-auto bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 border-0 shadow-md shadow-blue-300/40"
                  >
                    {status === 'loading' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

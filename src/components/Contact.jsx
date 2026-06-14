// components/Contact.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiInstagram, FiTwitter, FiLinkedin, FiYoutube, FiCheckCircle } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contactInfo = [
  { icon: <FiMail size={22} />, label: 'Email', value: 'contact@nayepankh.org', href: 'mailto:contact@nayepankh.org', color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30' },
  { icon: <FiPhone size={22} />, label: 'Phone', value: 'Available on official website', href: '#', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' },
  { icon: <FiMapPin size={22} />, label: 'Address', value: 'Serving communities across India', href: '#', color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/30' },
]

const socials = [
  { icon: <FiInstagram size={20} />, href: '#', label: 'Instagram', color: 'hover:bg-pink-500' },
  { icon: <FiTwitter size={20} />, href: '#', label: 'Twitter/X', color: 'hover:bg-sky-500' },
  { icon: <FiLinkedin size={20} />, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-600' },
  { icon: <FiYoutube size={20} />, href: '#', label: 'YouTube', color: 'hover:bg-red-500' },
]

export default function Contact() {
  const [ref, inView] = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const inputCls = 'w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400 transition-all'

  return (
    <section id="contact" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">Reach Out</p>
          <h2 className="section-title">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Questions, collaborations, relief drives, or volunteer partnerships - we'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4 mb-10">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 transition-all group card-hover"
                >
                  <div className={`${item.color} p-3 rounded-xl group-hover:scale-105 transition-transform`}>{item.icon}</div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-0.5">{item.label}</p>
                    <p className="text-gray-700 dark:text-gray-200 font-medium text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social media */}
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wide">Follow Us</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className={`w-11 h-11 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 ${s.color} hover:text-white transition-all duration-200 hover:-translate-y-1`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800"
          >
            <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-6">Send us a message</h3>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 px-4 py-3 rounded-xl mb-6 text-sm font-medium"
                >
                  <FiCheckCircle /> Message sent! We'll get back to you soon.
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="Your Name" required className={inputCls}
              />
              <input
                type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                placeholder="Email Address" required className={inputCls}
              />
              <textarea
                rows={5} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                placeholder="Your message..." required className={`${inputCls} resize-none`}
              />
              <button
                type="submit"
                className="w-full gradient-bg text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                <FiSend size={16} /> Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

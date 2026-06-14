// components/Volunteer.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiUser, FiMail, FiPhone, FiMapPin, FiStar, FiMessageSquare, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useScrollReveal'

const skillOptions = ['Teaching', 'Community Relief', 'Relief Distribution', 'Hygiene Awareness', 'Event Management', 'Community Outreach', 'Social Media', 'Photography', 'Translation', 'Animal Care']

const initialForm = { name: '', email: '', phone: '', city: '', skills: [], message: '' }
const initialErrors = {}

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required'
  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Enter a valid email'
  if (!form.phone.trim()) errors.phone = 'Phone is required'
  else if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) errors.phone = 'Enter a valid 10-digit number'
  if (!form.city.trim()) errors.city = 'City is required'
  if (form.skills.length === 0) errors.skills = 'Select at least one skill'
  return errors
}

export default function Volunteer() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [toast, setToast] = useState(null) // 'success' | 'error'
  const [ref, inView] = useScrollReveal()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const toggleSkill = (skill) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }))
    if (errors.skills) setErrors(prev => ({ ...prev, skills: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    // Store in localStorage
    const submissions = JSON.parse(localStorage.getItem('nayepankh-volunteers') || '[]')
    submissions.push({ ...form, id: Date.now(), submittedAt: new Date().toISOString() })
    localStorage.setItem('nayepankh-volunteers', JSON.stringify(submissions))
    setToast('success')
    setForm(initialForm)
    setErrors({})
    setTimeout(() => setToast(null), 5000)
  }

  const inputClass = (field) => `w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 ${
    errors[field]
      ? 'border-red-400 focus:ring-red-400/30 dark:border-red-500'
      : 'border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring-blue-400/20'
  } text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500`

  return (
    <section id="volunteer" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">Get Involved</p>
          <h2 className="section-title">
            Become a <span className="gradient-text">Volunteer</span>
          </h2>
          <p className="section-subtitle">
            Join students and youth volunteers making a real difference through education support, relief drives, social awareness, and community care.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl shadow-blue-500/5 p-8 md:p-12 border border-gray-100 dark:border-gray-800"
        >
          {/* Toast */}
          <AnimatePresence>
            {toast === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 px-5 py-4 rounded-xl mb-8"
              >
                <FiCheckCircle size={20} className="shrink-0" />
                <div>
                  <p className="font-semibold">Application submitted!</p>
                  <p className="text-sm opacity-80">Thank you for joining NayePankh. We'll reach out to you soon.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <span className="flex items-center gap-1.5"><FiUser size={14} /> Full Name</span>
                </label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Priya Sharma" className={inputClass('name')} />
                {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><FiAlertCircle size={12}/>{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <span className="flex items-center gap-1.5"><FiMail size={14} /> Email Address</span>
                </label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="priya@email.com" className={inputClass('email')} />
                {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><FiAlertCircle size={12}/>{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <span className="flex items-center gap-1.5"><FiPhone size={14} /> Phone Number</span>
                </label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" className={inputClass('phone')} />
                {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><FiAlertCircle size={12}/>{errors.phone}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <span className="flex items-center gap-1.5"><FiMapPin size={14} /> City</span>
                </label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="Delhi" className={inputClass('city')} />
                {errors.city && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><FiAlertCircle size={12}/>{errors.city}</p>}
              </div>
            </div>

            {/* Skills */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                <span className="flex items-center gap-1.5"><FiStar size={14} /> Skills (select all that apply)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {skillOptions.map(skill => (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      form.skills.includes(skill)
                        ? 'gradient-bg text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              {errors.skills && <p className="text-red-500 text-xs mt-2 flex items-center gap-1"><FiAlertCircle size={12}/>{errors.skills}</p>}
            </div>

            {/* Message */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <span className="flex items-center gap-1.5"><FiMessageSquare size={14} /> Why do you want to volunteer? (optional)</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your motivation and how you'd like to contribute..."
                className={`${inputClass('message')} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full gradient-bg text-white font-display font-bold py-4 rounded-xl text-lg hover:opacity-90 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              Submit Application
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

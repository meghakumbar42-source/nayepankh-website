// components/Testimonials.jsx
import { motion } from 'framer-motion'
import { FiArrowRight, FiBookOpen, FiHeart, FiTarget, FiUsers } from 'react-icons/fi'
import { FaGlobeAsia, FaSeedling } from 'react-icons/fa'
import { useScrollReveal } from '../hooks/useScrollReveal'

const joinReasons = [
  {
    icon: <FaSeedling size={24} />,
    title: 'Create Real Impact',
    desc: 'Contribute to initiatives that support education, hygiene awareness, food distribution, and community welfare.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-100 dark:border-emerald-900/30',
  },
  {
    icon: <FiUsers size={25} />,
    title: 'Join a Purpose-Driven Community',
    desc: 'Work alongside passionate students and volunteers committed to positive change.',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-100 dark:border-blue-900/30',
  },
  {
    icon: <FiBookOpen size={25} />,
    title: 'Gain Practical Experience',
    desc: 'Develop communication, teamwork, leadership, and community engagement skills.',
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-100 dark:border-amber-900/30',
  },
  {
    icon: <FiTarget size={25} />,
    title: 'Build Leadership Skills',
    desc: 'Take initiative, organize activities, and become a changemaker in your community.',
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'border-purple-100 dark:border-purple-900/30',
  },
  {
    icon: <FiHeart size={25} />,
    title: 'Support Meaningful Causes',
    desc: 'Participate in programs that directly help people and communities in need.',
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-950/30',
    border: 'border-rose-100 dark:border-rose-900/30',
  },
  {
    icon: <FaGlobeAsia size={24} />,
    title: 'Be Part of Positive Change',
    desc: 'Help create a more inclusive, supportive, and empowered society.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50 dark:bg-cyan-950/30',
    border: 'border-cyan-100 dark:border-cyan-900/30',
  },
]

export default function Testimonials() {
  const [ref, inView] = useScrollReveal()

  return (
    <section className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-purple-600 dark:text-purple-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">Volunteer Engagement</p>
          <h2 className="section-title">
            Why Join <span className="gradient-text">NayePankh?</span>
          </h2>
          <p className="section-subtitle">
            Become part of a student-led movement working to create meaningful social impact across communities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {joinReasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className={`group bg-white dark:bg-gray-900 rounded-2xl p-7 border ${reason.border} card-hover relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className={`inline-flex p-3 ${reason.bg} ${reason.color} rounded-xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {reason.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-3">{reason.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-12 rounded-3xl gradient-bg p-8 md:p-10 text-white overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.65) 1px, transparent 1px)',
              backgroundSize: '28px 28px'
            }}
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-xl md:text-2xl font-display font-bold leading-snug max-w-3xl">
              Every contribution matters. Whether you can give your time, skills, or ideas, there is a place for you at NayePankh Foundation.
            </p>
            <button
              onClick={() => document.querySelector('#volunteer')?.scrollIntoView({ behavior: 'smooth' })}
              className="shrink-0 bg-white text-blue-600 font-display font-bold px-7 py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-2xl hover:-translate-y-1 transition-all duration-200"
            >
              Become a Volunteer
              <FiArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// components/Certifications.jsx
import { motion } from 'framer-motion'
import { FiAward, FiCheckCircle, FiFileText, FiShield, FiUsers } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useScrollReveal'

const certificates = [
  {
    icon: <FiShield size={26} />,
    title: 'UP Government Registered NGO',
    detail: 'Recognized NGO structure for accountable social work.',
  },
  {
    icon: <FiAward size={26} />,
    title: '80G Certified NGO',
    detail: 'Eligible certification supporting trust-led giving.',
  },
  {
    icon: <FiFileText size={26} />,
    title: '12A Certified NGO',
    detail: 'Registered for transparent charitable operations.',
  },
  {
    icon: <FiUsers size={26} />,
    title: 'Student-Led Organization',
    detail: 'Driven by youth volunteers and community action.',
  },
]

export default function Certifications() {
  const [ref, inView] = useScrollReveal()

  return (
    <section className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">Trust & Recognition</p>
          <h2 className="section-title">
            Certified for <span className="gradient-text">Responsible Impact</span>
          </h2>
          <p className="section-subtitle">
            Professional trust markers that help donors, volunteers, and partners engage with confidence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              className="relative overflow-hidden rounded-2xl bg-[#fffdf7] dark:bg-gray-900 border border-amber-200/80 dark:border-amber-900/40 p-6 shadow-lg shadow-amber-500/5 card-hover"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-blue-500 to-emerald-500" />
              <div className="flex items-start justify-between gap-4 mb-8">
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300">
                  {cert.icon}
                </div>
                <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-300 text-xs font-bold uppercase tracking-widest">
                  <FiCheckCircle size={14} /> Verified
                </div>
              </div>

              <div className="border-y border-dashed border-amber-200 dark:border-amber-900/50 py-5">
                <p className="text-xs uppercase tracking-[0.24em] text-amber-700/70 dark:text-amber-300/70 mb-2">Certificate</p>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white leading-tight">{cert.title}</h3>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-5">{cert.detail}</p>
              <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-widest text-gray-400 dark:text-gray-500">
                <span>NayePankh</span>
                <span>Foundation</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

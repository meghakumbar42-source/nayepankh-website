// components/Impact.jsx
import { motion } from 'framer-motion'
import { FiBookOpen, FiDroplet, FiPackage } from 'react-icons/fi'
import { FaPaw } from 'react-icons/fa'
import { useScrollReveal } from '../hooks/useScrollReveal'

const impactAreas = [
  {
    icon: <FiBookOpen size={32} />,
    title: 'Education Support',
    desc: 'Volunteer-led learning and educational assistance.',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-100 dark:border-blue-900/30',
  },
  {
    icon: <FiPackage size={32} />,
    title: 'Food & Relief Support',
    desc: 'Helping families through food and community aid initiatives.',
    color: 'text-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-950/30',
    border: 'border-orange-100 dark:border-orange-900/30',
  },
  {
    icon: <FiDroplet size={32} />,
    title: 'Hygiene Awareness',
    desc: 'Awareness campaigns and sanitary support programs.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50 dark:bg-cyan-950/30',
    border: 'border-cyan-100 dark:border-cyan-900/30',
  },
  {
    icon: <FaPaw size={28} />,
    title: 'Animal Welfare',
    desc: 'Feeding and supporting stray animals and community care initiatives.',
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-100 dark:border-amber-900/30',
  },
]

export default function Impact() {
  const [ref, inView] = useScrollReveal()

  return (
    <section className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">Community Focus</p>
          <h2 className="section-title">Our Areas of <span className="gradient-text">Impact</span></h2>
          <p className="section-subtitle">
            We focus on practical, meaningful work across these core areas of community service and support.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {impactAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className={`group rounded-2xl p-8 border ${area.bg} ${area.border} hover:-translate-y-2 transition-all duration-300 card-hover`}
            >
              <div className={`inline-flex p-4 rounded-xl ${area.bg} ${area.color} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {area.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">{area.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{area.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-950/30 dark:to-emerald-950/30 border border-blue-100 dark:border-blue-900/30 p-8 md:p-12 text-center"
        >
          <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-4">Mission-Driven Impact</h3>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Every initiative is led by student volunteers who are committed to creating authentic, sustainable change in their communities. We measure success not in numbers, but in the trust we build and the lives we touch.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

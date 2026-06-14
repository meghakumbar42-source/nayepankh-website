// components/Programs.jsx
import { motion } from 'framer-motion'
import { FiBookOpen, FiDroplet, FiHeart, FiUsers, FiArrowRight } from 'react-icons/fi'
import { FaPaw } from 'react-icons/fa'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SafeImage from './SafeImage'

const programs = [
  {
    icon: <FiBookOpen size={26} />,
    title: 'Education Support',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-100 dark:border-blue-900/30',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=85',
    desc: 'Learning support for children through volunteer teaching, school support activities, and educational workshops.',
    tags: ['Teaching', 'School Support', 'Workshops'],
  },
  {
    icon: <FiDroplet size={26} />,
    title: 'Hygiene Awareness',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50 dark:bg-cyan-950/30',
    border: 'border-cyan-100 dark:border-cyan-900/30',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85',
    desc: 'Community awareness sessions on hygiene, women\'s health, sanitation, and preventive care.',
    tags: ['Workshops', 'Women\'s Health', 'Sanitation'],
  },
  {
    icon: <FaPaw size={24} />,
    title: 'Animal Welfare',
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-100 dark:border-amber-900/30',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
    desc: 'Animal care initiatives focused on feeding stray animals and building community support for animal welfare.',
    tags: ['Feeding Drives', 'Animal Care', 'Community Support'],
  },
  {
    icon: <FiUsers size={26} />,
    title: 'Youth Empowerment',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-100 dark:border-emerald-900/30',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=85',
    desc: 'Student volunteers collaborate, organize events, and lead community engagement with responsibility and compassion.',
    tags: ['Leadership', 'Volunteering', 'Outreach'],
  },
]

export default function Programs() {
  const [ref, inView] = useScrollReveal()

  return (
    <section id="programs" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">What We Do</p>
          <h2 className="section-title">
            Our <span className="gradient-text">Programs</span>
          </h2>
          <p className="section-subtitle">
            Student-led initiatives focused on education, dignity, health awareness, animal welfare, and community service.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className={`group bg-white dark:bg-gray-900 rounded-2xl border ${prog.border} card-hover relative overflow-hidden`}
            >
              <div className="relative h-52 overflow-hidden">
                <SafeImage src={prog.image} alt={`${prog.title} activity by NayePankh Foundation volunteers`} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" fallbackLabel={prog.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/65 via-transparent to-transparent" />
                <div className={`absolute left-5 bottom-5 inline-flex p-3 ${prog.bg} ${prog.color} rounded-xl shadow-lg`}>
                  {prog.icon}
                </div>
              </div>

              <div className="p-7">
                <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-3">{prog.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm mb-5">{prog.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {prog.tags.map((tag) => (
                    <span key={tag} className={`px-3 py-1 ${prog.bg} ${prog.color} text-xs font-medium rounded-full`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`flex items-center gap-1.5 ${prog.color} font-semibold text-sm group/btn`}
                >
                  Learn More
                  <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="mt-10 rounded-3xl bg-gray-50 dark:bg-gray-900 p-6 md:p-8 border border-gray-100 dark:border-gray-800"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">Student Leadership</p>
              <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white">Every program is driven by student volunteers committed to authentic community impact.</h3>
            </div>
            <button
              onClick={() => document.querySelector('#volunteer')?.scrollIntoView({ behavior: 'smooth' })}
              className="shrink-0 gradient-bg text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              <FiHeart size={16} /> Join a Drive
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// components/Hero.jsx
import { motion } from 'framer-motion'
import { FiArrowRight, FiBookOpen, FiDroplet, FiHeart, FiUsers } from 'react-icons/fi'
import SafeImage from './SafeImage'

const heroImage = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=85'

const missionCards = [
  {
    icon: <FiBookOpen size={18} />,
    title: 'Education Support',
    desc: 'Supporting learning opportunities for underprivileged children.',
  },
  {
    icon: <FiDroplet size={18} />,
    title: 'Hygiene Awareness',
    desc: 'Promoting health, sanitation, and dignity through awareness programs.',
  },
  {
    icon: <FiUsers size={18} />,
    title: 'Youth-Led Volunteering',
    desc: 'Students driving meaningful community impact.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-white dark:bg-gray-950"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_32%)]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid lg:grid-cols-[0.92fr_1.08fr] gap-12 items-center py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 lg:order-1"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
              <FiHeart size={14} className="text-rose-500" />
              Student-led NGO since 2020
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[1.05] mb-6"
          >
            <span className="text-gray-900 dark:text-white">NayePankh</span>
            <br />
            <span className="gradient-text">Foundation</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl mb-10"
          >
            A youth-led NGO supporting underprivileged communities through education support, hygiene awareness, animal welfare, and student-driven community service.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo('#volunteer')}
              className="group gradient-bg text-white font-semibold px-7 py-3.5 rounded-xl flex items-center gap-2 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              Become a Volunteer
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#programs')}
              className="font-semibold px-7 py-3.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore Programs
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-3 mt-12 max-w-2xl">
            {missionCards.map((card) => (
              <div key={card.title} className="group rounded-2xl bg-white/85 dark:bg-gray-900/80 border border-gray-100 dark:border-gray-800 p-4 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-300 group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white">{card.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-1">{card.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="order-1 lg:order-2"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-blue-500/10 border border-white/70 dark:border-gray-800">
            <SafeImage
              src={heroImage}
              alt="Student volunteers teaching children in an Indian community service setting"
              className="h-[420px] md:h-[560px] w-full object-cover"
              fallbackLabel="Student volunteers teaching children"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/55 via-transparent to-transparent" />
            <div className="absolute left-5 bottom-5 right-5 rounded-2xl bg-white/90 dark:bg-gray-950/85 backdrop-blur-md p-5 border border-white/70 dark:border-gray-800">
              <div className="flex items-start gap-3">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <FiUsers size={22} />
                </div>
                <div>
                  <p className="font-display font-bold text-gray-900 dark:text-white">Community-first impact</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Students and volunteers working directly with children, families, and local communities.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-400 to-transparent rounded-full" />
      </motion.div>
    </section>
  )
}

// components/About.jsx
import { motion } from 'framer-motion'
import { FiHeart, FiShield, FiStar, FiUsers } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SafeImage from './SafeImage'

const aboutImages = [
  {
    src: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=85',
    alt: 'Students conducting social service and relief activities',
    label: 'Relief and supplies support'
  },
  {
    src: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=85',
    alt: 'Youth volunteers working with children in the community',
    label: 'Youth-led community initiatives'
  }
]

const coreValues = [
  { icon: <FiHeart size={22} />, title: 'Compassion', desc: 'Serving families, children, and communities with dignity.' },
  { icon: <FiUsers size={22} />, title: 'Youth Leadership', desc: 'Students lead projects, drives, outreach, and local action.' },
  { icon: <FiShield size={22} />, title: 'Trust', desc: 'Registered, certified, and accountable in every initiative.' },
  { icon: <FiStar size={22} />, title: 'Service', desc: 'Focused on consistent, practical help where it is needed most.' },
]

const timeline = [
  { year: '2020', text: 'Students begin relief efforts during COVID-19' },
  { year: '2021', text: 'NayePankh Foundation officially launched' },
  { year: 'Expansion', text: 'Activities spread across multiple communities' },
  { year: 'Today', text: 'Student-led NGO creating social impact' },
]

export default function About() {
  const [ref, inView] = useScrollReveal()

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">Who We Are</p>
          <h2 className="section-title gradient-text">About NayePankh</h2>
          <p className="section-subtitle">
            A student-born movement that grew from emergency relief into long-term community service.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-10 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-10 border border-gray-100 dark:border-gray-800 shadow-xl shadow-blue-500/5"
          >
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              NayePankh Foundation was born during the COVID-19 pandemic when a group of students came together to support underprivileged communities. What began as a small relief effort evolved into a youth-led NGO dedicated to education support, hygiene awareness, community relief, animal welfare, and social service.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { title: 'Our Mission', text: 'To mobilize young volunteers for education support, relief work, social awareness, and practical community welfare.' },
                { title: 'Our Vision', text: 'An India where students become active citizens and every community receives care, dignity, and opportunity.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 p-5 border border-blue-100 dark:border-blue-900/40">
                  <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="grid grid-cols-2 gap-4"
          >
            {aboutImages.map((image, i) => (
              <div key={image.label} className={`relative overflow-hidden rounded-2xl border border-white dark:border-gray-800 shadow-lg ${i === 0 ? 'mt-8' : 'mb-8'}`}>
                <SafeImage src={image.src} alt={image.alt} className="h-80 w-full object-cover" fallbackLabel={image.label} />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/65 to-transparent" />
                <p className="absolute left-4 right-4 bottom-4 text-white text-sm font-semibold leading-snug">{image.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 justify-center mb-8">
            <FiStar className="text-yellow-500" />
            <h3 className="font-display font-bold text-2xl text-gray-800 dark:text-white">How It Started</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 card-hover"
              >
                <div className="text-sm font-bold uppercase tracking-widest text-blue-500 mb-3">{item.year}</div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{item.text}</p>
                {i < timeline.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 gradient-bg" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 mb-16"
        >
          <div className="rounded-3xl bg-white dark:bg-gray-900 p-8 border border-gray-100 dark:border-gray-800 shadow-xl shadow-emerald-500/5">
            <div className="text-6xl font-serif text-blue-200 dark:text-blue-900 leading-none mb-2">"</div>
            <blockquote className="text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white leading-tight">
              "Real change begins when compassionate people come together to serve their communities."
            </blockquote>
            
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-4">
            {coreValues.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.45 + i * 0.08 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 card-hover border border-gray-100 dark:border-gray-800"
              >
                <div className="inline-flex p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-300 mb-4">{val.icon}</div>
                <h4 className="font-display font-bold text-gray-800 dark:text-white mb-2">{val.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

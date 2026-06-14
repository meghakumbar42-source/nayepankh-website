// components/Gallery.jsx
import { motion } from 'framer-motion'
import { FiBookOpen, FiDroplet, FiHeart, FiUsers } from 'react-icons/fi'
import { FaPaw } from 'react-icons/fa'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SafeImage from './SafeImage'

const categories = [
  {
    icon: <FiBookOpen size={18} />,
    title: 'Education Drives',
    description: 'Teaching children, school support activities, and educational workshops.',
    images: [
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=700&q=85',
    ],
  },
  {
    icon: <FiDroplet size={18} />,
    title: 'Hygiene Awareness',
    description: 'Awareness sessions, women\'s health campaigns, sanitation programs, and community education.',
    images: [
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=700&q=85',
    ],
  },
  {
    icon: <FaPaw size={17} />,
    title: 'Animal Welfare',
    description: 'Feeding stray animals and community animal care activities.',
    images: [
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=700&q=85',
    ],
  },
  {
    icon: <FiUsers size={18} />,
    title: 'Volunteer Activities',
    description: 'Teamwork, event organization, and community outreach.',
    images: [
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=700&q=85',
    ],
  },
]

export default function Gallery() {
  const [ref, inView] = useScrollReveal()

  return (
    <section id="gallery" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-widest text-center mb-3">On the Ground</p>
          <h2 className="section-title">
            Our <span className="gradient-text">Community Work</span>
          </h2>
          <p className="section-subtitle">
            Student-led initiatives across education, hygiene awareness, animal welfare, and youth-driven community engagement.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {categories.map((category, i) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 * i }}
              className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm card-hover"
            >
              <div className="grid grid-cols-3 gap-1 h-56">
                {category.images.map((src, index) => (
                  <SafeImage
                    key={src}
                    src={src}
                    alt={`${category.title} ${index + 1}`}
                    className={`h-full w-full object-cover ${index === 0 ? 'col-span-2' : ''}`}
                    fallbackLabel={category.title}
                  />
                ))}
              </div>
              <div className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-300">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">{category.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-2">{category.description}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

// components/Logo.jsx
import { motion } from 'framer-motion'

export default function Logo({ onClick, variant = 'navbar' }) {
  const isFooter = variant === 'footer'
  const size = isFooter ? 40 : 40

  return (
    <motion.button
      onClick={onClick}
      className="flex items-center gap-3 group focus:outline-none"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      {/* Logo Image */}
      <div className="relative">
        <img
          src="/logo.jpg"
          alt="NayePankh Logo"
          width={size}
          height={size}
          className="drop-shadow-md object-contain"
        />

        {/* Subtle hover glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/30 to-emerald-400/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />
      </div>

      {/* Branding Text */}
      <div className={`leading-tight ${isFooter ? '' : 'hidden sm:block'}`}>
        <span
          className={`block font-display font-bold text-base ${
            isFooter ? 'text-white' : 'text-gray-900 dark:text-white'
          }`}
        >
          NayePankh
        </span>

        <span
          className={`block text-xs font-medium tracking-widest uppercase ${
            isFooter
              ? 'text-gray-400'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          Foundation
        </span>
      </div>
    </motion.button>
  )
}
// components/Footer.jsx
import { FiInstagram, FiTwitter, FiLinkedin, FiYoutube, FiHeart, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import Logo from './Logo'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Volunteer', href: '#volunteer' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <FiInstagram size={18} />, href: '#', label: 'Instagram' },
  { icon: <FiTwitter size={18} />, href: '#', label: 'Twitter' },
  { icon: <FiLinkedin size={18} />, href: '#', label: 'LinkedIn' },
  { icon: <FiYoutube size={18} />, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo onClick={() => scrollTo('#home')} variant="footer" />
            </div>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              A student-led NGO working for education support, hygiene awareness, food distribution, clothing support, animal welfare, and community impact across India.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm hover:text-blue-400 transition-colors hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-5">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><FiMail size={14} /> contact@nayepankh.org</li>
              <li className="flex items-center gap-2"><FiPhone size={14} /> Available on official website</li>
              <li className="flex items-center gap-2"><FiMapPin size={14} /> Serving communities across India</li>
            </ul>
            <div className="mt-6 p-4 bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-400 mb-2 font-medium">NGO Registration</p>
              <p className="text-xs text-gray-500">UP Government Registered NGO with 80G and 12A certification.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>Copyright {new Date().getFullYear()} NayePankh Foundation. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <FiHeart className="text-rose-500" size={14} /> by student volunteers
          </p>
        </div>
      </div>
    </footer>
  )
}

// hooks/useDarkMode.js
// Custom hook to persist dark/light mode in localStorage
import { useState, useEffect } from 'react'

export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('nayepankh-theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('nayepankh-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('nayepankh-theme', 'light')
    }
  }, [isDark])

  return [isDark, setIsDark]
}

// components/SafeImage.jsx
import { useState } from 'react'

export default function SafeImage({ src, alt, className = '', fallbackLabel = 'NayePankh Foundation', children }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br from-blue-600 via-emerald-500 to-cyan-500 ${className}`}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.75) 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <p className="font-display font-bold text-white text-lg leading-snug drop-shadow">{fallbackLabel}</p>
        </div>
        {children}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

import { useId } from 'react'

type DoomgramIconProps = {
  className?: string
}

export function DoomgramIcon({ className }: DoomgramIconProps) {
  const gradientId = useId()

  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="6" y1="44" x2="42" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f9ce34" />
          <stop offset="0.38" stopColor="#ee2a7b" />
          <stop offset="0.72" stopColor="#6228d7" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${gradientId})`} />
      <rect x="11.5" y="11.5" width="25" height="25" rx="8" fill="none" stroke="#fff" strokeWidth="3.1" />
      <circle cx="24" cy="24" r="6.1" fill="none" stroke="#fff" strokeWidth="3.1" />
      <circle cx="32.1" cy="15.9" r="2.05" fill="#fff" />
    </svg>
  )
}

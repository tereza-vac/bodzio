type SlopifyIconProps = {
  className?: string
}

export function SlopifyIcon({ className }: SlopifyIconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="#1ed760" />
      <path
        d="M13.2 18.4c7.4-3.1 16.2-2.6 22.4 1.4"
        fill="none"
        stroke="#111"
        strokeWidth="3.3"
        strokeLinecap="round"
      />
      <path
        d="M14.6 24.6c6.4-2.5 13.8-2.1 19.2 1.2"
        fill="none"
        stroke="#111"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M16.2 30.6c5.2-1.8 11.2-1.5 15.6 1"
        fill="none"
        stroke="#111"
        strokeWidth="2.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Hafif, satır içi SVG ikon seti — harici bağımlılık yok. */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function Star({ className, ...rest }) {
  // Tarabya Yıldız logosundaki dört uçlu yıldız motifi
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
      <path
        d="M12 0.5 13.6 9.1 22 12 13.6 14.9 12 23.5 10.4 14.9 2 12 10.4 9.1Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Arrow({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export function Chevron({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="M5 9l7 7 7-7" />
    </svg>
  )
}

export function Phone({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  )
}

export function Mail({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <rect x="2" y="4" width="20" height="16" rx="1.5" />
      <path d="m2.5 6 9.5 7 9.5-7" />
    </svg>
  )
}

export function Pin({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  )
}

export function Instagram({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Check({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="m4 12.5 5.5 5.5L20 6.5" />
    </svg>
  )
}

export function Clock({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M12 7v5.4l3.4 2" />
    </svg>
  )
}

export function Book({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v4H6.5A2.5 2.5 0 0 1 4 19.5Z" />
    </svg>
  )
}

export function Compass({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2Z" />
    </svg>
  )
}

export function Spark({ className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true" {...rest}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  )
}

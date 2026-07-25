import { NavLink } from 'react-router-dom'

const LINKS = [
  { label: 'Okul Öncesi', to: '/okul/okul-oncesi' },
  { label: 'İlkokul', to: '/okul/ilkokul' },
  { label: 'Ortaokul', to: '/okul/ortaokul' },
  { label: 'Çift Dilli Eğitim', to: '/okul/cift-dilli-egitim' },
  { label: 'Akademik Yapı', to: '/okul/akademik' },
]

/** Kademeler arası hızlı geçiş şeridi. */
export default function LevelNav() {
  return (
    <div className="shell">
      <nav className="subnav" aria-label="Kademeler">
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

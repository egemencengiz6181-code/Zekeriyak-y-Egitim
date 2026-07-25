import { Phone, Mail, Pin, Instagram } from './icons.jsx'
import Reveal from './Reveal.jsx'

export function InfoGrid({ inst }) {
  const rows = [
    {
      label: 'Adres',
      icon: <Pin className="footer__icon" style={{ marginTop: 0 }} />,
      value: inst.address,
    },
    {
      label: 'Telefon',
      icon: <Phone className="footer__icon" style={{ marginTop: 0 }} />,
      value: <a href={inst.phoneHref}>{inst.phone}</a>,
    },
    {
      label: 'E-posta',
      icon: <Mail className="footer__icon" style={{ marginTop: 0 }} />,
      value: <a href={`mailto:${inst.email}`}>{inst.email}</a>,
    },
  ]
  return (
    <div className="infogrid">
      {rows.map((r, i) => (
        <Reveal className="info" key={r.label} delay={i * 80}>
          <span className="info__label">{r.label}</span>
          <span className="info__value">{r.value}</span>
        </Reveal>
      ))}
    </div>
  )
}

export function MapEmbed({ inst }) {
  return (
    <iframe
      className="map"
      title={`${inst.name} konum`}
      src={`https://www.google.com/maps?q=${inst.mapQuery}&output=embed&hl=tr`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  )
}

export function SocialRow({ inst }) {
  return (
    <a
      className="linkarrow"
      href={inst.instagram}
      target="_blank"
      rel="noreferrer"
      style={{ gap: '0.6rem' }}
    >
      <Instagram style={{ width: 15, height: 15 }} />
      {inst.instagramLabel}
    </a>
  )
}

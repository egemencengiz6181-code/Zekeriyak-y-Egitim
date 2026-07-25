import { Link } from 'react-router-dom'
import { GROUP, OKUL, KURS } from '../data/site.js'
import { Phone, Mail, Pin, Instagram, Star, Arrow } from './icons.jsx'

const GROUP_LINKS = [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Kurumlarımız', to: '/kurumlarimiz' },
  { label: 'İletişim', to: '/iletisim' },
]

const OKUL_LINKS = [
  { label: 'Okul Ana Sayfa', to: '/okul' },
  { label: 'Hakkımızda', to: '/okul/hakkimizda' },
  { label: 'Akademik', to: '/okul/akademik' },
  { label: 'Okul Öncesi', to: '/okul/okul-oncesi' },
  { label: 'İlkokul', to: '/okul/ilkokul' },
  { label: 'Ortaokul', to: '/okul/ortaokul' },
  { label: 'Çift Dilli Eğitim', to: '/okul/cift-dilli-egitim' },
  { label: 'Kampüs Olanakları', to: '/okul/kampus-olanaklari' },
  { label: 'Fiziki Yapı', to: '/okul/fiziki-yapi' },
  { label: 'Okul Kuralları', to: '/okul/okul-kurallari' },
  { label: 'Atatürk Köşesi', to: '/okul/ataturk-kosesi' },
  { label: 'Kayıt & Burs', to: '/okul/kayit-burs' },
  { label: 'SSS', to: '/okul/sss' },
  { label: 'İletişim', to: '/okul/iletisim' },
]

const KURS_LINKS = [
  { label: 'Kurs Ana Sayfa', to: '/kurs' },
  { label: 'Hakkımızda', to: '/kurs/hakkimizda' },
  { label: 'Programlar', to: '/kurs/programlar' },
  { label: '7. Sınıf', to: '/kurs/programlar/7-sinif' },
  { label: '8. Sınıf & LGS', to: '/kurs/programlar/8-sinif' },
  { label: '11. Sınıf', to: '/kurs/programlar/11-sinif' },
  { label: '12. Sınıf & YKS', to: '/kurs/programlar/12-sinif' },
  { label: 'Mezun & YKS', to: '/kurs/programlar/mezun' },
  { label: 'Deneme Kulübü', to: '/kurs/programlar/deneme-kulubu' },
  { label: 'Rehberlik', to: '/kurs/rehberlik' },
  { label: 'Başarılarımız', to: '/kurs/basarilarimiz' },
  { label: 'İletişim', to: '/kurs/iletisim' },
]

function ContactBlock({ inst }) {
  return (
    <div className="footer__contact">
      <div className="footer__contact-row">
        <Phone className="footer__icon" />
        <a href={inst.phoneHref}>{inst.phone}</a>
      </div>
      <div className="footer__contact-row">
        <Mail className="footer__icon" />
        <a href={`mailto:${inst.email}`}>{inst.email}</a>
      </div>
      <div className="footer__contact-row">
        <Pin className="footer__icon" />
        <span>{inst.address}</span>
      </div>
      <div className="footer__contact-row">
        <Instagram className="footer__icon" />
        <a href={inst.instagram} target="_blank" rel="noreferrer">
          {inst.instagramLabel}
        </a>
      </div>
    </div>
  )
}

export default function Footer({ context = 'grup', inst }) {
  const year = new Date().getFullYear()
  const isOkul = context === 'okul'
  const isKurs = context === 'kurs'
  const links = isOkul ? OKUL_LINKS : isKurs ? KURS_LINKS : GROUP_LINKS
  const wash = isKurs ? KURS.photoSoft : OKUL.photoSoft

  return (
    <footer className="footer">
      <img className="footer__wash" src={wash} alt="" aria-hidden="true" />
      <div className="shell">
        <div className="footer__grid">
          {/* Marka */}
          <div>
            {isOkul && <img className="footer__brand-logo" src={OKUL.logo} alt={OKUL.name} />}
            {isKurs && (
              <img
                className="footer__brand-logo footer__brand-logo--chip"
                src={KURS.logo}
                alt={KURS.name}
              />
            )}
            {!isOkul && !isKurs && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                  marginBottom: '1.25rem',
                  color: '#fff',
                }}
              >
                <Star style={{ width: 20, height: 20, color: 'var(--gold-500)' }} />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                  Zekeriyaköy Eğitim Kurumları
                </span>
              </div>
            )}
            <p style={{ maxWidth: '38ch', lineHeight: 1.7 }}>
              {isOkul
                ? 'Her öğrencinin kendi yıldızını keşfettiği bir öğrenme yolculuğu.'
                : isKurs
                  ? 'Zekeriyaköy’den Türkiye’nin en iyi okullarına.'
                  : GROUP.tagline}
            </p>
          </div>

          {/* Sayfalar */}
          <div>
            <p className="footer__title">Sayfalar</p>
            <nav className="footer__list">
              {links.slice(0, 8).map((l) => (
                <Link to={l.to} key={l.to}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="footer__title">{isOkul || isKurs ? 'Devamı' : 'Kurumlarımız'}</p>
            {isOkul || isKurs ? (
              <nav className="footer__list">
                {links.slice(8).map((l) => (
                  <Link to={l.to} key={l.to}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            ) : (
              <div className="footer__inst">
                <Link to="/okul">
                  <span>Tarabya Yıldız Koleji</span>
                  <Arrow style={{ width: 14, height: 14 }} />
                </Link>
                <Link to="/kurs">
                  <span>Fen Bilimleri</span>
                  <Arrow style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            )}
          </div>

          {/* İletişim */}
          <div>
            <p className="footer__title">İletişim</p>
            {isKurs ? (
              <ContactBlock inst={KURS} />
            ) : isOkul ? (
              <ContactBlock inst={OKUL} />
            ) : (
              <div style={{ display: 'grid', gap: '1.6rem' }}>
                <div>
                  <p className="footer__title" style={{ marginBottom: '0.7rem' }}>
                    Tarabya Yıldız
                  </p>
                  <ContactBlock inst={OKUL} />
                </div>
                <div>
                  <p className="footer__title" style={{ marginBottom: '0.7rem' }}>
                    Fen Bilimleri
                  </p>
                  <ContactBlock inst={KURS} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {inst?.name || GROUP.name}. Tüm hakları saklıdır.
          </span>
          <span>Sarıyer · İstanbul</span>
        </div>
      </div>
    </footer>
  )
}

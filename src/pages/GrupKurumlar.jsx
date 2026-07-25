import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { SectionHead, Btn } from '../components/ui.jsx'
import { OKUL, KURS } from '../data/site.js'
import { OKUL_LEVELS } from '../data/okul.js'
import { KURS_PROGRAMS } from '../data/kurs.js'

export default function GrupKurumlar() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kurumlarımız' }]}
        title="Kurumlarımız"
        lede="Okul öncesinden mezun programlarına kadar tüm kademeleri kapsayan iki kurum."
        bg="/img/okul-bina-soft.jpg"
      />

      {/* Okul */}
      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Okul"
            title="Tarabya Yıldız Koleji"
            aside={<p className="lede">{OKUL.summary}</p>}
          />
          <div className="cards cards--3">
            {OKUL_LEVELS.map((lv, i) => (
              <Reveal className="card" key={lv.slug} delay={i * 80}>
                <span className="card__num">{lv.eyebrow}</span>
                <h3 className="card__title">{lv.title}</h3>
                <p className="card__text">{lv.text}</p>
                <div style={{ marginTop: '0.6rem' }}>
                  <Link className="linkarrow" to={lv.to}>
                    Detaylı Bilgi
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: '2.2rem' }}>
            <Btn to="/okul" variant="solid">
              Okul Sayfasına Git
            </Btn>
          </div>
        </div>
      </section>

      {/* Kurs */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Kurs"
            title="Zekeriyaköy Nazmi Arıkan Fen Bilimleri"
            aside={<p className="lede">{KURS.summary}</p>}
          />
          <div className="cards cards--4">
            {KURS_PROGRAMS.map((p, i) => (
              <Reveal className="card" key={p.slug} delay={i * 60}>
                <span className="card__num">{p.group}</span>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.short}</p>
                <div style={{ marginTop: '0.6rem' }}>
                  <Link className="linkarrow" to={`/kurs/programlar/${p.slug}`}>
                    Detay
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: '2.2rem' }}>
            <Btn to="/kurs" variant="solid">
              Kurs Sayfasına Git
            </Btn>
          </div>
        </div>
      </section>
    </>
  )
}

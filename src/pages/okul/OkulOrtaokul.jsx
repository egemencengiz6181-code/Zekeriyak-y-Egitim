import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import {
  SectionHead,
  IndexList,
  KeyList,
  Accordion,
  Btn,
  CTA,
  Stats,
} from '../../components/ui.jsx'
import LevelNav from './LevelNav.jsx'
import { OKUL_MIDDLE } from '../../data/okul.js'

export default function OkulOrtaokul() {
  const d = OKUL_MIDDLE
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Akademik', to: '/okul/akademik' },
          { label: d.title },
        ]}
        title={d.title}
        lede={d.lede}
        bg="/img/stock/sinif-ders-soft.jpg"
        aside={
          <span className="levelmark">
            <span className="levelmark__glyph">{d.glyph}</span>
            5 – 8. Sınıf · LGS
          </span>
        }
      />
      <LevelNav />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Ortaokul Programımız</p>
              <h2>Düşünme, üretme ve sorumluluk alma dönemi</h2>
              {d.body.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/lise-sinif.jpg" alt="Ortaokul dersi" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>7+1</strong>
                <span>Günlük Ders Sistemi</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Program" title="Ortaokul programının altı yapı taşı" />
          <IndexList items={d.program} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Yabancı Dil"
            title={d.cambridge.title}
            aside={<p className="lede">{d.cambridge.text}</p>}
          />
          <KeyList items={d.cambridge.items} />
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionHead overline="8. Sınıflar" title={d.lgs.title} />
          <p className="lede" style={{ color: 'rgba(255,255,255,.78)', marginBottom: '2.5rem' }}>
            {d.lgs.text}
          </p>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
            {d.lgs.items.map((it, i) => (
              <Reveal
                key={it.k}
                delay={i * 100}
                style={{
                  border: '1px solid rgba(255,255,255,.14)',
                  padding: '1.6rem',
                  display: 'grid',
                  gap: '0.6rem',
                }}
              >
                <span className="overline">{String(i + 1).padStart(2, '0')}</span>
                <h3 style={{ fontSize: 'var(--step-1)' }}>{it.k}</h3>
                <p style={{ fontSize: 'var(--step--1)', lineHeight: 1.7 }}>{it.v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
            <Reveal className="panel">
              <p className="overline">Günlük İşleyiş</p>
              <h3 style={{ fontSize: 'var(--step-1)' }}>Ders akışı</h3>
              <p>{d.daily}</p>
            </Reveal>
            <Reveal className="panel panel--outline" delay={100}>
              <p className="overline">Akademik Takip</p>
              <h3 style={{ fontSize: 'var(--step-1)' }}>Tarama sınavları</h3>
              <p>{d.tracking}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats
            cols={4}
            items={[
              { value: 'B1–B2', label: 'CEFR İngilizce Düzeyi' },
              { value: '40 dk', label: 'Ders Süresi' },
              { value: '8', label: 'Günlük Ders Sayısı' },
              { value: '6', label: 'Yıllık Tarama Sınavı' },
            ]}
          />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Sık Sorulan Sorular" title="Velilerimizin merak ettikleri" />
          <Accordion items={d.faq} defaultOpen={0} />
        </div>
      </section>

      <CTA
        overline="LGS Hazırlık"
        title="LGS sürecinde yanınızdayız"
        text="Öğrencilerimiz 5. sınıftan itibaren planlı ve kademeli bir LGS hazırlık programına alınır."
        bg="/img/stock/bireysel-calisma.jpg"
        actions={
          <>
            <Btn to="/okul/kayit-burs" variant="accent">
              Kayıt & Burs
            </Btn>
            <Btn to="/kurs/programlar/8-sinif" variant="light">
              Kurs LGS Programı
            </Btn>
          </>
        }
      />
    </>
  )
}

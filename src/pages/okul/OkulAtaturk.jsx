import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, Quote } from '../../components/ui.jsx'
import { OKUL_ATATURK } from '../../data/okul.js'

export default function OkulAtaturk() {
  const d = OKUL_ATATURK
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Kurumsal', to: '/okul/hakkimizda' },
          { label: 'Atatürk Köşesi' },
        ]}
        title="Atatürk Köşesi"
        lede={d.lede}
        bg="/img/stock/kutuphane-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Başöğretmenimize Saygıyla</p>
              {d.intro.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="panel" delay={120}>
              <Quote
                text="Hayatta en hakiki mürşit ilimdir."
                by="Mustafa Kemal Atatürk"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Dört Başlıkta" title="Atatürk ve çağdaş eğitim" />
          <IndexList items={d.sections} />
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionHead overline="Sözleriyle" title="Yolculuğumuza ilham veren sözler" />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
            {d.quotes.map((q, i) => (
              <Reveal
                key={q}
                delay={i * 110}
                style={{
                  border: '1px solid rgba(255,255,255,.14)',
                  padding: 'clamp(1.5rem,3vw,2.2rem)',
                }}
              >
                <Quote text={q} />
              </Reveal>
            ))}
          </div>
          <p className="lede" style={{ color: 'rgba(255,255,255,.78)', marginTop: '2.5rem' }}>
            {d.closing}
          </p>
        </div>
      </section>
    </>
  )
}

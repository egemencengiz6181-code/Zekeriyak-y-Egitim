import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal.jsx'
import { Btn, SectionHead, IndexList, Stats, Quote, CTA } from '../../components/ui.jsx'
import { OKUL } from '../../data/site.js'
import { OKUL_HERO, OKUL_INTRO, OKUL_LEVELS, OKUL_WHY } from '../../data/okul.js'
import { Star } from '../../components/icons.jsx'

export default function OkulHome() {
  return (
    <>
      {/* Hero */}
      <section className="insthero">
        <img className="insthero__img" src={OKUL.photo} alt="" aria-hidden="true" />
        <div className="shell insthero__inner">
          <div>
            <Reveal>
              <img className="insthero__logo" src={OKUL.logo} alt={OKUL.name} />
            </Reveal>
            <Reveal delay={90}>
              <p className="overline">{OKUL_HERO.eyebrow}</p>
            </Reveal>
            <Reveal delay={170}>
              <h1 className="insthero__title">
                {OKUL_HERO.title[0]} <br />
                <em>{OKUL_HERO.title[1]}</em>
              </h1>
            </Reveal>
            <Reveal delay={260}>
              <p className="insthero__lede">{OKUL_HERO.lede}</p>
            </Reveal>
            <Reveal delay={340}>
              <div className="insthero__actions">
                <Btn to="/okul/akademik" variant="accent">
                  Akademik Yapı
                </Btn>
                <Btn to="/okul/kayit-burs" variant="light">
                  Kayıt & Burs
                </Btn>
              </div>
            </Reveal>
          </div>
          <Reveal className="insthero__side" delay={430}>
            {OKUL_HERO.facts.map((f) => (
              <div className="insthero__fact" key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Biz kimiz */}
      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">{OKUL_INTRO.overline}</p>
              <h2>{OKUL_INTRO.title}</h2>
              {OKUL_INTRO.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
              <div style={{ marginTop: '0.8rem' }}>
                <Btn to="/okul/hakkimizda" variant="ghost">
                  Hakkımızda
                </Btn>
              </div>
            </div>
            <Reveal className="figure figure--tall" delay={130}>
              <img src="/img/stock/ilkokul.jpg" alt="Sınıf ortamı" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>15+</strong>
                <span>Yıl Deneyim</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Kademeler */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Eğitim Verdiğimiz Sınıflar"
            title="Tüm kademeleri keşfedin"
            aside={
              <p className="lede">
                Okul öncesinden ortaokula kadar her kademede öğrenci merkezli, uygulama tabanlı ve
                çift dilli bir program yürütüyoruz.
              </p>
            }
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))' }}>
            {OKUL_LEVELS.map((lv, i) => (
              <Reveal key={lv.slug} delay={i * 110}>
                <Link to={lv.to} className="tile" style={{ height: '100%' }}>
                  <div className="tile__media">
                    <img src={lv.image} alt={lv.title} loading="lazy" />
                  </div>
                  <div className="tile__body">
                    <span className="tile__eyebrow">{lv.eyebrow}</span>
                    <h3 className="tile__title">{lv.title}</h3>
                    <p className="tile__text">{lv.text}</p>
                    <div className="tile__meta">
                      {lv.tags.map((t) => (
                        <span className="chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="tile__foot">
                    <span className="linkarrow">Detaylı Bilgi</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Neden biz */}
      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Sınıfın Ötesinde Bir Eğitim"
            title="Tarabya Yıldız’ı tercih etmek için sebepler"
          />
          <IndexList items={OKUL_WHY} />
        </div>
      </section>

      {/* Rakamlar */}
      <section className="section--tight">
        <div className="shell">
          <Stats
            cols={4}
            items={[
              { value: '18', label: 'Maks. Sınıf Mevcudu' },
              { value: '8', label: 'Yaşam Atölyesi' },
              { value: 'B1–B2', label: 'Ortaokul CEFR Düzeyi' },
              { value: '08.50', label: 'Ders Başlangıcı' },
            ]}
          />
        </div>
      </section>

      {/* Alıntı */}
      <section className="section section--ink">
        <div className="shell" style={{ position: 'relative' }}>
          <Star
            style={{
              width: 120,
              height: 120,
              color: '#fff',
              opacity: 0.05,
              position: 'absolute',
              right: 0,
              top: '-2rem',
            }}
          />
          <Quote
            text="Her çocuk bir yıldızdır. Biz, onların parlayacağı ortamı oluştururuz."
            by="Tarabya Yıldız Koleji"
          />
        </div>
      </section>

      <CTA
        overline="Merak ettikleriniz için"
        title="Eğitimde fark yaratan adres"
        text="Her öğrencimizin bireysel yolculuğu bizim için eşsizdir. Öğrencimizin gelişiminin her aşamasında ona rehberlik eden uzman bir ekiple güvenli adımlar atmasını sağlıyoruz."
        bg="/img/stock/kampus.jpg"
        actions={
          <>
            <Btn to="/okul/kayit-burs" variant="accent">
              Kayıt & Burs
            </Btn>
            <Btn to="/okul/iletisim" variant="light">
              Bize Ulaşın
            </Btn>
          </>
        }
      />
    </>
  )
}

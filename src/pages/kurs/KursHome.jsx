import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal.jsx'
import {
  Btn,
  SectionHead,
  Stats,
  IndexList,
  Marquee,
  CTA,
  Quote,
} from '../../components/ui.jsx'
import { KURS } from '../../data/site.js'
import {
  KURS_HERO,
  KURS_STATS,
  KURS_PROGRAMS,
  KURS_ABOUT,
  KURS_SCHOOLS,
  KURS_CLAIMS,
  KURS_SCORES,
} from '../../data/kurs.js'

export default function KursHome() {
  return (
    <>
      {/* Hero */}
      <section className="insthero">
        <img className="insthero__img" src={KURS.photo} alt="" aria-hidden="true" />
        <div className="shell insthero__inner">
          <div>
            <Reveal>
              <img className="insthero__logo insthero__logo--chip" src={KURS.logo} alt={KURS.name} />
            </Reveal>
            <Reveal delay={90}>
              <p className="overline">{KURS_HERO.eyebrow}</p>
            </Reveal>
            <Reveal delay={170}>
              <h1 className="insthero__title">
                {KURS_HERO.title[0]} <br />
                <em>{KURS_HERO.title[1]}</em>
              </h1>
            </Reveal>
            <Reveal delay={260}>
              <p className="insthero__lede">{KURS_HERO.lede}</p>
            </Reveal>
            <Reveal delay={340}>
              <div className="insthero__actions">
                <Btn to="/kurs/programlar" variant="accent">
                  Programları İncele
                </Btn>
                <Btn to="/kurs/iletisim" variant="light">
                  Kayıt ve Bilgi Al
                </Btn>
              </div>
            </Reveal>
          </div>
          <Reveal className="insthero__side" delay={430}>
            {KURS_HERO.facts.map((f) => (
              <div className="insthero__fact" key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Programlar */}
      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Programlarımız"
            title="Her öğrencinin hedefine özel ders programları"
            aside={
              <div className="stack">
                <p className="lede">
                  7. sınıftan mezun programına kadar; LGS ve YKS hazırlığında uzmanlıkla
                  hazırlanmış sekiz farklı program.
                </p>
                <Btn to="/kurs/programlar" variant="ghost" size="sm">
                  Tüm Programlar
                </Btn>
              </div>
            }
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))' }}>
            {KURS_PROGRAMS.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <Link to={`/kurs/programlar/${p.slug}`} className="tile" style={{ height: '100%' }}>
                  <div className="tile__media">
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                  <div className="tile__body">
                    <span className="tile__eyebrow">{p.group}</span>
                    <h3 className="tile__title">{p.title}</h3>
                    <p className="tile__text">{p.short}</p>
                    <div className="tile__meta">
                      <span className="chip chip--accent">{p.hours}</span>
                    </div>
                  </div>
                  <div className="tile__foot">
                    <span className="linkarrow">Detayları Gör</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Neden biz */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Kanıtlanmış Başarı"
            title="Neden Zekeriyaköy Fen Bilimleri?"
            lede="Deneyimli öğretmen kadrosu, bireysel öğrenci takibi, Baykuş Kütüphanesi ve 15 yılı aşkın kanıtlanmış başarıyla fark yaratıyoruz."
          />
          <IndexList items={KURS_ABOUT.why} />
        </div>
      </section>

      {/* Sağlam temel */}
      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Fen Bilimleri</p>
              <h2>{KURS_ABOUT.science.title}</h2>
              <p className="lede">{KURS_ABOUT.science.text}</p>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/bireysel-calisma.jpg" alt="Sınava hazırlık" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>%94</strong>
                <span>YKS Başarı Oranı</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats items={KURS_STATS} cols={4} />
        </div>
      </section>

      {/* Başarılar */}
      <section className="section section--ink">
        <div className="shell">
          <SectionHead
            overline="Başarı Hikâyeleri"
            title="Öğrencilerimizin gerçek başarıları ilham veriyor"
            aside={
              <Btn to="/kurs/basarilarimiz" variant="light" size="sm">
                Tüm Başarılarımız
              </Btn>
            }
          />
          <div className="scores">
            {KURS_SCORES.slice(0, 4).map((s, i) => (
              <Reveal className="score" key={s.name} delay={i * 80}>
                <span className="score__tag">{s.tag}</span>
                <span className="score__value">{s.value}</span>
                <span className="score__name">{s.name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={KURS_SCHOOLS} />
      <Marquee items={KURS_CLAIMS} reverse />

      {/* Kurucu */}
      <section className="section">
        <div className="shell">
          <div className="person">
            <Reveal className="person__initials">{KURS_ABOUT.founder.initials}</Reveal>
            <div className="stack">
              <Quote text={KURS_ABOUT.founder.quote} by={`${KURS_ABOUT.founder.name} · ${KURS_ABOUT.founder.role}`} />
              <Btn to="/kurs/hakkimizda" variant="ghost" size="sm">
                Hakkımızda
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <CTA
        overline="Kayıt için müsait"
        title="Başlamaya hazır mısın?"
        text="Ücretsiz ön görüşme ile hedefini belirle."
        bg="/img/kurs-bina.jpg"
        actions={
          <>
            <Btn to="/kurs/iletisim" variant="accent">
              Hemen Başvur
            </Btn>
            <Btn href={KURS.phoneHref} variant="light">
              {KURS.phone}
            </Btn>
          </>
        }
      />
    </>
  )
}

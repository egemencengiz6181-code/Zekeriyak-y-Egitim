import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { Btn, LinkArrow, SectionHead, IndexList, Marquee } from '../components/ui.jsx'
import { GROUP, GROUP_STATS, GROUP_PRINCIPLES, OKUL, KURS } from '../data/site.js'
import { KURS_SCHOOLS } from '../data/kurs.js'
import { Star, Arrow } from '../components/icons.jsx'

function Pillar({ inst, kicker, title, text, tags, variant, image, logoChip }) {
  return (
    <Reveal>
      <Link to={inst.base} className={`pillar pillar--${variant}`}>
        <img className="pillar__img" src={image} alt="" />
        <img
          className={`pillar__logo${logoChip ? ' pillar__logo--chip' : ''}`}
          src={inst.logo}
          alt={inst.name}
        />
        <p className="pillar__kicker">{kicker}</p>
        <h3 className="pillar__title">{title}</h3>
        <p className="pillar__text">{text}</p>
        <div className="pillar__tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <span className="btn btn--light" style={{ alignSelf: 'flex-start' }}>
          Kurumu Keşfet
          <Arrow className="btn__arrow" />
        </span>
      </Link>
    </Reveal>
  )
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grouphero">
        <img className="grouphero__wash" src="/img/okul-bina-soft.jpg" alt="" aria-hidden="true" />
        <div className="shell grouphero__inner">
          <div>
            <Reveal>
              <p className="overline">Sarıyer · İstanbul · 1995’ten Beri</p>
            </Reveal>
            <Reveal delay={110}>
              <h1 className="grouphero__title">
                İki kurum,
                <em>tek yolculuk.</em>
              </h1>
            </Reveal>
            <Reveal delay={220}>
              <p className="lede" style={{ marginTop: '1.8rem' }}>
                {GROUP.intro}
              </p>
            </Reveal>
            <Reveal delay={320}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2.2rem' }}>
                <Btn to="/okul" variant="solid">
                  Okulu Keşfet
                </Btn>
                <Btn to="/kurs" variant="ghost">
                  Kursu Keşfet
                </Btn>
              </div>
            </Reveal>
          </div>

          <Reveal className="grouphero__meta" delay={420}>
            <p className="overline overline--plain" style={{ color: 'var(--ink-mute)' }}>
              Rakamlarla
            </p>
            <div className="grouphero__stats">
              {GROUP_STATS.map((s) => (
                <div className="grouphero__stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Kurumlar */}
      <section className="section" id="kurumlar">
        <div className="shell">
          <SectionHead
            overline="Kurumlarımız"
            title="Hangi yoldan başlarsanız başlayın, hedef aynı."
            aside={
              <p className="lede">
                Tarabya Yıldız Koleji okul öncesinden ortaokula uzanan bütüncül bir kolej eğitimi
                sunar. Zekeriyaköy Nazmi Arıkan Fen Bilimleri ise LGS ve YKS hazırlığında otuz yıla
                yaklaşan bir uzmanlığı temsil eder.
              </p>
            }
          />
          <div className="pillars">
            <Pillar
              inst={OKUL}
              variant="okul"
              image={OKUL.photo}
              kicker="Okul · Anaokulu · İlkokul · Ortaokul"
              title="Tarabya Yıldız Koleji"
              text="Çift dilli, proje tabanlı ve öğrenci merkezli bir kolej. Her öğrencinin kendi yıldızını keşfettiği bir öğrenme yolculuğu."
              tags={['Çift Dilli Eğitim', 'Cambridge', 'Maks. 18 Kişi', 'LGS Hazırlık']}
            />
            <Pillar
              inst={KURS}
              variant="kurs"
              image={KURS.photo}
              logoChip
              kicker="Kurs · LGS & YKS Hazırlık"
              title="Zekeriyaköy Nazmi Arıkan Fen Bilimleri"
              text="1995’ten bu yana Sarıyer’de sınav hazırlığı. Küçük gruplar, bireysel takip, yapay zekâ destekli analiz ve haftalık Türkiye geneli denemeler."
              tags={['LGS', 'TYT & AYT', 'Mezun Programı', 'Deneme Kulübü']}
            />
          </div>
        </div>
      </section>

      {/* İlkeler */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Ortak Zemin"
            title="Aynı yönetim anlayışı, iki farklı uzmanlık."
            lede="Grubumuzun tamamında geçerli olan dört temel ilke; hangi kurumda olursanız olun, aynı akademik disiplinle karşılaşmanızı sağlar."
          />
          <IndexList items={GROUP_PRINCIPLES} />
        </div>
      </section>

      {/* Yolculuk */}
      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Eğitim Yolculuğu</p>
              <h2>Okul öncesinden üniversiteye kesintisiz bir hat.</h2>
              <p className="lede">
                Çocuğunuz anaokulunda başlayan yolculuğuna kolejimizde devam eder; ortaokulda
                LGS’ye kademeli olarak hazırlanır. Lise yıllarında ve mezuniyet sonrasında ise
                kursumuzun YKS programları devreye girer.
              </p>
              <div className="indexlist" style={{ marginTop: '1rem' }}>
                {[
                  { n: '01', t: 'Okul Öncesi — İlkokul', d: 'Tarabya Yıldız Koleji · 3 yaş – 4. sınıf', to: '/okul/okul-oncesi' },
                  { n: '02', t: 'Ortaokul & LGS', d: 'Tarabya Yıldız Koleji · 5 – 8. sınıf', to: '/okul/ortaokul' },
                  { n: '03', t: 'LGS Destek Programları', d: 'Fen Bilimleri · 7 – 8. sınıf', to: '/kurs/programlar/8-sinif' },
                  { n: '04', t: 'Lise & YKS', d: 'Fen Bilimleri · 10 – 12. sınıf, mezun', to: '/kurs/programlar/12-sinif' },
                ].map((s, i) => (
                  <Reveal className="indexlist__row" key={s.n} delay={i * 60}>
                    <span className="indexlist__num">{s.n}</span>
                    <h3 className="indexlist__title">
                      <Link to={s.to}>{s.t}</Link>
                    </h3>
                    <p className="indexlist__text">{s.d}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal className="figure figure--tall" delay={140}>
              <img src="/img/stock/kitaplar.jpg" alt="Eğitim materyalleri" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>K12+</strong>
                <span>Kademe Aralığı</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Yerleşimler */}
      <section className="section section--ink">
        <div className="shell">
          <SectionHead
            overline="Kampüslerimiz"
            title="Sarıyer’in iki noktasında, aynı çatı altında."
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
            {[OKUL, KURS].map((inst, i) => (
              <Reveal key={inst.key} delay={i * 110}>
                <article
                  style={{
                    border: '1px solid rgba(255,255,255,.14)',
                    padding: 'clamp(1.5rem,3vw,2.2rem)',
                    display: 'grid',
                    gap: '0.85rem',
                    height: '100%',
                  }}
                >
                  <p className="overline">{inst.kicker}</p>
                  <h3 style={{ fontSize: 'var(--step-2)' }}>{inst.name}</h3>
                  <p style={{ fontSize: 'var(--step--1)', lineHeight: 1.7 }}>{inst.address}</p>
                  <p style={{ fontSize: 'var(--step--1)' }}>
                    <a href={inst.phoneHref}>{inst.phone}</a> ·{' '}
                    <a href={`mailto:${inst.email}`}>{inst.email}</a>
                  </p>
                  <div style={{ marginTop: '0.6rem' }}>
                    <Link className="btn btn--light btn--sm" to={`${inst.base}/iletisim`}>
                      İletişim & Konum
                      <Arrow className="btn__arrow" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Başarı şeridi */}
      <section className="section--tight" style={{ paddingBlock: '0' }}>
        <Marquee items={KURS_SCHOOLS} />
      </section>

      {/* CTA */}
      <section className="section">
        <div className="shell">
          <div
            className="panel"
            style={{ display: 'grid', gap: '1.6rem', alignItems: 'center' }}
          >
            <Star style={{ width: 26, height: 26, color: 'var(--accent)' }} />
            <h2 style={{ fontSize: 'var(--step-3)' }}>
              Çocuğunuz için doğru başlangıcı birlikte planlayalım.
            </h2>
            <p className="lede">
              Kayıt, burs ve program bilgileri için kurumlarımızla doğrudan iletişime
              geçebilirsiniz.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Btn to="/okul/kayit-burs" variant="solid">
                Okul · Kayıt & Burs
              </Btn>
              <Btn to="/kurs/iletisim" variant="ghost">
                Kurs · Randevu Al
              </Btn>
              <LinkArrow to="/iletisim">Tüm iletişim bilgileri</LinkArrow>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, Btn, CTA } from '../../components/ui.jsx'
import { OKUL_LEVELS, OKUL_WHY } from '../../data/okul.js'

export default function OkulAkademik() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Akademik' },
        ]}
        title="Akademik"
        lede="Öğrenci merkezli, çağdaş yöntemleri benimseyen ve gelişmelere açık bir öğretim ortamı sağlamayı temel ilke edindik."
        bg="/img/stock/derslik-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Akademik Anlayışımız</p>
              <h2>Bilimsel ve yaratıcı her türlü çalışmaya açık olmak esastır.</h2>
              <p className="lede">
                Çocuklarımızın yaşadıkları topluma yabancılaşmadan bir dünya vatandaşı olarak
                yetişmeleri için paylaşımcılık, iş birliği, özgürlük, mutluluk, dürüstlük,
                alçakgönüllülük, sevgi, barış, saygı, sorumluluk, hoşgörü ve yardımseverlik gibi
                evrensel ve kültürel değerlere büyük önem veriyoruz.
              </p>
              <p>
                Kademelerimizin tamamında çift dilli eğitim programı, proje tabanlı öğrenme ve
                bireysel akademik takip birlikte yürütülür. Öğrencilerimize düzenli formatif
                taramalar uygulanır; sonuçlara göre bireysel etüt programları oluşturulur.
              </p>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/kutuphane.jpg" alt="Kütüphane" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Kademelerimiz" title="Eğitim verdiğimiz sınıflar" />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))' }}>
            {OKUL_LEVELS.map((lv, i) => (
              <Reveal key={lv.slug} delay={i * 100}>
                <Link to={lv.to} className="tile" style={{ height: '100%' }}>
                  <div className="tile__media">
                    <img src={lv.image} alt={lv.title} loading="lazy" />
                  </div>
                  <div className="tile__body">
                    <span className="tile__eyebrow">{lv.ages}</span>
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
          <div style={{ marginTop: '2rem' }}>
            <Btn to="/okul/cift-dilli-egitim" variant="ghost">
              Çift Dilli Eğitim Programı
            </Btn>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead overline="Yaklaşımımız" title="Akademik yapımızı besleyen ilkeler" />
          <IndexList items={OKUL_WHY} />
        </div>
      </section>

      <CTA
        overline="Kayıt"
        title="Kademe seçimi konusunda destek alın"
        text="Çocuğunuzun yaşına ve gelişim düzeyine en uygun kademe için rehberlik birimimizle görüşebilirsiniz."
        bg="/img/stock/kampus.jpg"
        actions={
          <>
            <Btn to="/okul/kayit-burs" variant="accent">
              Kayıt & Burs
            </Btn>
            <Btn to="/okul/iletisim" variant="light">
              İletişim
            </Btn>
          </>
        }
      />
    </>
  )
}

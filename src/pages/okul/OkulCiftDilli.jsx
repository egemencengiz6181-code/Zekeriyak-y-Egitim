import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, KeyList, CheckList, Btn, CTA } from '../../components/ui.jsx'
import LevelNav from './LevelNav.jsx'
import { OKUL_BILINGUAL } from '../../data/okul.js'

export default function OkulCiftDilli() {
  const d = OKUL_BILINGUAL
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Akademik', to: '/okul/akademik' },
          { label: 'Çift Dilli Eğitim' },
        ]}
        title={d.title}
        lede={d.lede}
        bg="/img/stock/kitaplar-soft.jpg"
        aside={<span className="levelmark"><span className="levelmark__glyph">EN</span>{d.scope}</span>}
      />
      <LevelNav />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Bilingual Education Program</p>
              <h2>Dil öğretilmez; yaşamın bir parçası olarak benimsenir.</h2>
              {d.body.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/okul-oncesi.jpg" alt="Çift dilli etkinlik" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Model" title="Communication English (CE) yaklaşımı" />
          <KeyList items={d.model} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Ders Yapısı"
            title="Günün üç ana dil bileşeni"
            lede="Öğrenciler günü çift dilli bir rutin içinde geçirir; her bileşen dilin farklı bir becerisine odaklanır."
          />
          <IndexList items={d.program} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <div className="split">
            <div className="stack">
              <p className="overline">Program Kazanımları</p>
              <h2 style={{ fontSize: 'var(--step-3)' }}>Çift dilli eğitim programı</h2>
              <KeyList items={d.bilingualProgram} />
            </div>
            <div className="stack">
              <p className="overline">Eğitim Metotları</p>
              <h3>Communication English’te kullanılan yöntemler</h3>
              <CheckList items={d.methods} />
              <Reveal className="figure figure--wide" delay={120} style={{ marginTop: '1.5rem' }}>
                <img src="/img/stock/calisma-grubu.jpg" alt="Dil çalışması" loading="lazy" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTA
        overline="Kayıt"
        title="Çift dilli sınıflarımız hakkında bilgi alın"
        bg="/img/stock/kutuphane.jpg"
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

import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import {
  SectionHead,
  KeyList,
  CheckList,
  Accordion,
  Stats,
  Btn,
  CTA,
} from '../../components/ui.jsx'
import { OKUL_RULES } from '../../data/okul.js'

export default function OkulKurallar() {
  const d = OKUL_RULES
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Kurumsal', to: '/okul/hakkimizda' },
          { label: 'Okul Kuralları' },
        ]}
        title="Okul Kuralları"
        lede="Temel eğitim ilkelerimiz, günlük akış ve işleyişimiz."
        bg="/img/stock/derslik-soft.jpg"
        aside={<span className="levelmark"><span className="levelmark__glyph">✓</span>{d.period}</span>}
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Temel Eğitim İlkeleri</p>
              <h2>Bireysel potansiyele göre bir yaklaşım</h2>
              {d.intro.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/sinif-ders.jpg" alt="Sınıf" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Öğrenci Profilimiz"
            title="Donanımlı bir 21. yüzyıl bireyi"
            lede="Tarabya Yıldız Koleji öğrencisi; hem akademik hem de sosyal yönden donanımlı, ulusal kimliği güçlü, evrensel değerlere açık, özgüvenli, üretken ve duyarlı bir bireydir."
          />
          <KeyList items={d.profile} />
        </div>
      </section>

      {/* Günlük zaman çizelgesi */}
      <section className="section">
        <div className="shell">
          <SectionHead overline="Günlük Akış" title="Zaman çizelgesi" />
          <div className="split split--wide-text">
            <Reveal>
              <table className="schedule">
                <thead>
                  <tr>
                    <th>Ders</th>
                    <th style={{ textAlign: 'right' }}>Saat</th>
                  </tr>
                </thead>
                <tbody>
                  {d.schedule.map(([name, time]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      <td>{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <div className="stack">
              <Stats cols={3} items={d.scheduleFacts} />
              <Reveal className="panel" delay={100} style={{ marginTop: '1.5rem' }}>
                <p className="overline">Etüt / Tamamlayıcı Öğretim</p>
                <p>{d.studyHall}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Kişiselleştirilmiş öğretim */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Öğretim Yaklaşımı"
            title={d.personalized.title}
            aside={<p className="lede">{d.personalized.text}</p>}
          />
          <Reveal className="panel" style={{ marginBottom: '2.5rem' }}>
            <p className="overline">Öğrenme Stilleri Envanteri</p>
            <p style={{ maxWidth: '86ch' }}>{d.personalized.inventory}</p>
          </Reveal>
          <p className="overline" style={{ marginBottom: '1rem' }}>
            Pekiştireç / Ödev Yaklaşımı
          </p>
          <KeyList items={d.personalized.homework} />
        </div>
      </section>

      {/* Kurallar */}
      <section className="section">
        <div className="shell">
          <SectionHead overline="İşleyiş" title="Temel okul kuralları" />
          <Accordion
            items={d.rules.map((r) => ({ q: r.title, a: r.text }))}
            defaultOpen={0}
          />
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionHead
            overline="Ölçme & Değerlendirme"
            title="İzleme ve düzey belirleme sınavları"
          />
          <CheckList items={d.exams} />
        </div>
      </section>

      <CTA
        overline="İletişim"
        title="Kurallar ve işleyiş hakkında sorularınız mı var?"
        bg="/img/okul-bina.jpg"
        actions={
          <>
            <Btn to="/okul/sss" variant="accent">
              Sık Sorulan Sorular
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

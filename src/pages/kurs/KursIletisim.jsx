import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, Btn, CheckList } from '../../components/ui.jsx'
import { InfoGrid, MapEmbed, SocialRow } from '../../components/ContactInfo.jsx'
import ContactForm from '../../components/ContactForm.jsx'
import { KURS } from '../../data/site.js'
import { KURS_PROGRAMS } from '../../data/kurs.js'

export default function KursIletisim() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Fen Bilimleri', to: '/kurs' },
          { label: 'İletişim' },
        ]}
        title="İletişim"
        lede="Sormak istedikleriniz için bize ulaşın. Hemen dönüş yapalım."
        bg="/img/kurs-bina-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <InfoGrid inst={KURS} />
          <Reveal style={{ marginTop: '1.5rem' }}>
            <MapEmbed inst={KURS} />
          </Reveal>
          <div style={{ marginTop: '1.5rem' }}>
            <SocialRow inst={KURS} />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Ücretsiz Ön Görüşme</p>
              <h2>Randevu oluşturun</h2>
              <p className="lede">
                Seviye Belirleme Sınavı ve tanışma görüşmesi ile öğrencinin mevcut durumunu birlikte
                değerlendiriyor, uygun programa yönlendiriyoruz.
              </p>
              <CheckList
                items={[
                  'Seviye Belirleme Sınavı',
                  'Rehberlik birimimizle tanışma görüşmesi',
                  'Programa ve ders saatlerine göre planlama',
                  'Veli bilgilendirme raporlaması',
                ]}
              />
            </div>
            <Reveal delay={120}>
              <ContactForm
                kurum={KURS.name}
                title="Randevu / bilgi formu"
                levelOptions={KURS_PROGRAMS.map((p) => p.title)}
                submitLabel="Randevu Talep Et"
                note="Talebiniz bize ulaştığında en kısa sürede sizi arayacağız."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Hızlı Erişim"
            title="Program sayfalarına göz atın"
            aside={
              <Btn to="/kurs/programlar" variant="ghost" size="sm">
                Tüm Programlar
              </Btn>
            }
          />
          <div className="cards cards--4">
            {KURS_PROGRAMS.map((p, i) => (
              <Reveal className="card" key={p.slug} delay={i * 50}>
                <span className="card__num">{p.hours}</span>
                <h3 className="card__title" style={{ fontSize: 'var(--step-0)' }}>
                  <Link to={`/kurs/programlar/${p.slug}`}>{p.title}</Link>
                </h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

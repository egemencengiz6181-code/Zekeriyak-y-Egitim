import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { SectionHead, Btn } from '../components/ui.jsx'
import { InfoGrid, MapEmbed, SocialRow } from '../components/ContactInfo.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { GROUP, OKUL, KURS } from '../data/site.js'

/** Ortak formda kurum, seçilen konunun önekinden belirlenir. */
function kurumFromSubject(subject) {
  if (subject?.startsWith('Okul')) return OKUL.name
  if (subject?.startsWith('Kurs')) return KURS.name
  return GROUP.name
}

export default function GrupIletisim() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'İletişim' }]}
        title="İletişim"
        lede="Hangi kurumla ilgili bilgi almak istediğinizi seçin; ilgili birimimiz size dönüş yapsın."
        bg="/img/kurs-bina-soft.jpg"
      />

      {[OKUL, KURS].map((inst, idx) => (
        <section
          className={`section${idx === 1 ? ' section--alt' : ''}`}
          key={inst.key}
          id={inst.key}
        >
          <div className="shell">
            <SectionHead
              overline={inst.kicker}
              title={inst.name}
              aside={
                <div className="stack">
                  <p className="lede">{inst.summary}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                    <Btn to={inst.base} variant="ghost" size="sm">
                      Kurum Sayfası
                    </Btn>
                    <SocialRow inst={inst} />
                  </div>
                </div>
              }
            />
            <InfoGrid inst={inst} />
            <Reveal style={{ marginTop: '1.5rem' }}>
              <MapEmbed inst={inst} />
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Form</p>
              <h2>Size dönelim.</h2>
              <p className="lede">
                Kayıt, burs, program içerikleri ve ders saatleri hakkındaki tüm sorularınız için
                formu doldurabilirsiniz.
              </p>
            </div>
            <Reveal delay={120}>
              <ContactForm
                kurum={kurumFromSubject}
                title="Bilgi talebi"
                subjectOptions={[
                  'Okul — Kayıt & Burs',
                  'Okul — Genel bilgi',
                  'Kurs — Program bilgisi',
                  'Kurs — Ücretsiz ön görüşme',
                  'Diğer',
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

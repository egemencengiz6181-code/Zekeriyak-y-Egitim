import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, Btn } from '../../components/ui.jsx'
import { InfoGrid, MapEmbed, SocialRow } from '../../components/ContactInfo.jsx'
import ContactForm from '../../components/ContactForm.jsx'
import { OKUL } from '../../data/site.js'
import { OKUL_CONTACT_INTRO, OKUL_WHY } from '../../data/okul.js'

export default function OkulIletisim() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'İletişim' },
        ]}
        title="İletişim"
        lede="Sorularınız mı var? Hemen sizi arayalım."
        bg="/img/okul-bina-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <InfoGrid inst={OKUL} />
          <Reveal style={{ marginTop: '1.5rem' }}>
            <MapEmbed inst={OKUL} />
          </Reveal>
          <div style={{ marginTop: '1.5rem' }}>
            <SocialRow inst={OKUL} />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Vizyonumuz</p>
              <h2>
                {OKUL_CONTACT_INTRO.title[0]}
                <br />
                <span className="serif-em">{OKUL_CONTACT_INTRO.title[1]}</span>
              </h2>
              {OKUL_CONTACT_INTRO.body.map((p, i) => (
                <p key={i} className={i === 0 ? 'lede' : undefined}>
                  {p}
                </p>
              ))}
              <div style={{ marginTop: '0.8rem' }}>
                <Btn to="/okul/kayit-burs" variant="ghost">
                  Kayıt & Burs
                </Btn>
              </div>
            </div>
            <Reveal delay={120}>
              <ContactForm
                kurum={OKUL.name}
                title="Sizi arayalım"
                subjectOptions={[
                  'Kayıt bilgisi',
                  'Bursluluk sınavı',
                  'Kampüs ziyareti',
                  'Servis & yemek',
                  'Diğer',
                ]}
                submitLabel="Gönder"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Neden Tarabya Yıldız?"
            title="Tercih etmek için sebepler"
          />
          <IndexList items={OKUL_WHY} />
        </div>
      </section>
    </>
  )
}

import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, CheckList, KeyList } from '../../components/ui.jsx'
import ContactForm from '../../components/ContactForm.jsx'
import { InfoGrid } from '../../components/ContactInfo.jsx'
import { OKUL_SCHOLARSHIP, OKUL_CAMPUS } from '../../data/okul.js'
import { OKUL } from '../../data/site.js'

export default function OkulKayitBurs() {
  const d = OKUL_SCHOLARSHIP
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Kayıt & Burs' },
        ]}
        title="Kayıt & Bursluluk"
        lede={d.lede}
        bg="/img/stock/kitaplar-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Süreç"
            title="Dört adımda kayıt ve burs"
            aside={
              <div className="stack">
                <p className="lede">
                  Bursluluk sınavı ve ara sınıf akademik başarı bursu başvuruları için önce ön
                  başvuru formunu doldurmanız yeterli.
                </p>
                <CheckList items={d.notes} />
              </div>
            }
          />
          <IndexList items={d.steps} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Ön Başvuru Formu</p>
              <h2>Bursluluk sınavı başvurusu</h2>
              <p className="lede">
                Öğrencinin kademesini seçerek başvurunuzu iletebilirsiniz. Kayıt birimimiz sınav
                takvimi ve burs oranları hakkında sizi bilgilendirecektir.
              </p>
              <div style={{ marginTop: '1rem' }}>
                <p className="overline" style={{ marginBottom: '1rem' }}>
                  Ücretlendirme
                </p>
                <KeyList items={OKUL_CAMPUS.registration} />
              </div>
            </div>
            <Reveal delay={120}>
              <ContactForm
                kurum={OKUL.name}
                title="Bursluluk sınavı başvuru formu"
                levelOptions={d.levels}
                submitLabel="Başvuruyu Gönder"
                note="Başvurunuz kayıt birimimize iletilir; sınav takvimi ve süreç hakkında sizi arayacağız."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead overline="İletişim" title="Kayıt birimimize ulaşın" />
          <InfoGrid inst={OKUL} />
        </div>
      </section>
    </>
  )
}

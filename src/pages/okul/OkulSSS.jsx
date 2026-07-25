import PageHero from '../../components/PageHero.jsx'
import { SectionHead, Accordion, Btn, CTA } from '../../components/ui.jsx'
import { OKUL_FAQ, OKUL_PRESCHOOL, OKUL_PRIMARY, OKUL_MIDDLE } from '../../data/okul.js'

export default function OkulSSS() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Kurumsal', to: '/okul/hakkimizda' },
          { label: 'SSS' },
        ]}
        title="Sık Sorulan Sorular"
        lede="Kurumsal yaklaşımımız, akademik takip, yabancı dil ve kayıt süreçlerine dair en çok merak edilenler."
        bg="/img/stock/calisma-grubu-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <SectionHead overline="Genel" title="Kurumsal ve akademik sorular" />
          <Accordion items={OKUL_FAQ} defaultOpen={0} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Okul Öncesi" title="Anaokulu ile ilgili sorular" />
          <Accordion items={OKUL_PRESCHOOL.faq} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead overline="İlkokul" title="İlkokul ile ilgili sorular" />
          <Accordion items={OKUL_PRIMARY.faq} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Ortaokul" title="Ortaokul ile ilgili sorular" />
          <Accordion items={OKUL_MIDDLE.faq} />
        </div>
      </section>

      <CTA
        overline="Cevabını bulamadınız mı?"
        title="Sorularınızı doğrudan bize iletin"
        bg="/img/okul-bina.jpg"
        actions={
          <>
            <Btn to="/okul/iletisim" variant="accent">
              İletişim
            </Btn>
            <Btn to="/okul/kayit-burs" variant="light">
              Kayıt & Burs
            </Btn>
          </>
        }
      />
    </>
  )
}

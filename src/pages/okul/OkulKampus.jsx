import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, IndexList, KeyList, Btn, CTA } from '../../components/ui.jsx'
import { OKUL_CAMPUS } from '../../data/okul.js'

export default function OkulKampus() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Tarabya Yıldız', to: '/okul' },
          { label: 'Kurumsal', to: '/okul/hakkimizda' },
          { label: 'Kampüs Olanakları' },
        ]}
        title="Kampüs Olanakları"
        lede={OKUL_CAMPUS.lede}
        bg="/img/stock/kampus-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Öğrenme Ortamı</p>
              <h2>Merak ve keşif duygusunu pekiştiren bir kampüs</h2>
              <p className="lede">
                Okulumuz; uygun öğrenme ortamı sağlanmış açık ve kapalı alan sınıfları, alanında
                uzman öğretmenleri ve modern öğrenme materyalleri ile çocuğun merak ve keşif
                duygusunu pekiştirmeyi hedefler.
              </p>
              <div style={{ marginTop: '0.6rem' }}>
                <Btn to="/okul/fiziki-yapi" variant="ghost">
                  Fiziki Yapımız
                </Btn>
              </div>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/okul-bina.jpg" alt="Tarabya Yıldız kampüsü" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead overline="Hizmetler" title="Kampüsümüzde sunulan olanaklar" />
          <IndexList items={OKUL_CAMPUS.items} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Kampüsten"
            title="Öğrenme alanlarımız"
            aside={
              <p className="lede">
                Spor salonu, yüzme havuzu, sanat atölyeleri, konferans salonu ve sessiz çalışma
                alanları; günün her saatinde farklı bir öğrenme biçimine ev sahipliği yapar.
              </p>
            }
          />
          <div className="gallery">
            {[
              { src: '/img/stock/yuzme.jpg', alt: 'Yarı olimpik yüzme havuzu', cls: 'gallery__item--feature' },
              { src: '/img/stock/sanat-atolye.jpg', alt: 'Sanat atölyesi', cls: '' },
              { src: '/img/stock/spor.jpg', alt: 'Spor alanı', cls: '' },
              { src: '/img/stock/konferans.jpg', alt: 'Çok amaçlı salon', cls: '' },
              { src: '/img/stock/etut.jpg', alt: 'Kütüphane ve etüt alanı', cls: '' },
            ].map((g, i) => (
              <Reveal className={`gallery__item ${g.cls}`} key={g.src} delay={i * 60}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Kayıt Bilgileri"
            title="Ücretlendirme kapsamı"
            lede="Kayıt sürecinde sık sorulan başlıkları netleştirmek isteriz."
          />
          <KeyList items={OKUL_CAMPUS.registration} />
        </div>
      </section>

      <CTA
        overline="Kampüs Ziyareti"
        title="Kampüsümüzü yerinde görmek ister misiniz?"
        text="Randevu oluşturarak kampüsümüzü gezebilir, öğretmenlerimizle tanışabilirsiniz."
        bg="/img/okul-bina.jpg"
        actions={
          <>
            <Btn to="/okul/iletisim" variant="accent">
              Randevu Al
            </Btn>
            <Btn to="/okul/okul-kurallari" variant="light">
              Okul Kuralları
            </Btn>
          </>
        }
      />
    </>
  )
}

import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { SectionHead, IndexList, Stats, Quote, Btn } from '../components/ui.jsx'
import { GROUP, GROUP_PRINCIPLES, GROUP_STATS, OKUL, KURS } from '../data/site.js'

export default function GrupHakkimizda() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hakkımızda' }]}
        title="Bir eğitim geleneği, iki uzmanlık alanı"
        lede={GROUP.tagline}
        bg="/img/stock/kutuphane-soft.jpg"
      />

      <section className="section">
        <div className="shell">
          <div className="split split--wide-text">
            <div className="stack">
              <p className="overline">Kimiz?</p>
              <h2>Sınıfın içinden gelen bir yönetim anlayışı.</h2>
              <p className="lede">{GROUP.intro}</p>
              <p>
                Yönetim kurulumuz tamamen öğretmen kökenli eğitimcilerden oluşur. Temel uzmanlık
                alanımız sınav hazırlığıdır; dershanecilikten gelen güçlü akademik birikim ve saha
                deneyimi doğrudan okul modelimize entegre edilmiştir.
              </p>
              <p>
                Aynı yapı içerisinde İstanbul’da uzun yıllardır marka değeri oluşturmuş kurumlar
                dahil olmak üzere toplam 15 eğitim kurumu bulunmaktadır. Bu birikim, öğrencilerimizin
                akademik hedeflerine güvenli ve sürdürülebilir bir şekilde ilerlemelerini sağlar.
              </p>
            </div>
            <Reveal className="figure figure--tall" delay={120}>
              <img src="/img/stock/calisma-grubu.jpg" alt="Öğrenci çalışma grubu" loading="lazy" />
              <div className="figure__badge figure__badge--bl">
                <strong>15</strong>
                <span>Eğitim Kurumu</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <Stats items={GROUP_STATS} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            overline="Temel İlkelerimiz"
            title="Her kurumda geçerli dört ilke"
            lede="Kurumlarımız farklı yaş gruplarına ve farklı hedeflere hizmet eder; ancak yaklaşımın omurgası aynıdır."
          />
          <IndexList items={GROUP_PRINCIPLES} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead overline="Kurumlarımız" title="İki kurum, iki uzmanlık" />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))' }}>
            {[
              {
                inst: OKUL,
                img: '/img/stock/ilkokul.jpg',
                lines: [
                  'Anaokulu, ilkokul ve ortaokul kademelerinde çift dilli eğitim.',
                  'Cambridge Uluslararası Program ve Communication English modeli.',
                  '5. sınıftan itibaren kademeli LGS hazırlığı.',
                  'Maksimum 18 kişilik sınıflar ve bireysel etüt desteği.',
                ],
              },
              {
                inst: KURS,
                img: '/img/stock/bireysel-calisma.jpg',
                lines: [
                  '1995’ten bu yana Sarıyer’de sınav hazırlığı.',
                  '7 – 12. sınıf, mezun ve açık lise programları.',
                  'Yapay zekâ destekli dijital analiz ve kişisel soru bankası.',
                  'Haftalık Türkiye geneli LGS ve YKS denemeleri.',
                ],
              },
            ].map((c, i) => (
              <Reveal key={c.inst.key} delay={i * 120}>
                <article className="tile" style={{ height: '100%' }}>
                  <div className="tile__media">
                    <img src={c.img} alt={c.inst.name} loading="lazy" />
                  </div>
                  <div className="tile__body">
                    <span className="tile__eyebrow">{c.inst.kicker}</span>
                    <h3 className="tile__title">{c.inst.name}</h3>
                    <ul className="checklist" style={{ marginTop: '0.5rem' }}>
                      {c.lines.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="tile__foot">
                    <Btn to={c.inst.base} variant="ghost" size="sm">
                      Kurumu Keşfet
                    </Btn>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <Quote
            text="Eğitimde kalite bir varış noktası değil, her öğrencide devam eden bitmez bir arayıştır."
            by="Nazmi Arıkan · Kurucu"
          />
        </div>
      </section>
    </>
  )
}

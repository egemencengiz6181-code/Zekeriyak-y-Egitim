import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SectionHead, Btn, CTA } from '../../components/ui.jsx'
import { KURS_PROGRAMS, KURS_PROGRAM_GROUPS, getProgram } from '../../data/kurs.js'

export default function KursProgramlar() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Fen Bilimleri', to: '/kurs' },
          { label: 'Programlar' },
        ]}
        title="Programlarımız"
        lede="Her öğrencinin hedefine özel, uzmanlıkla hazırlanmış ders programları."
        bg="/img/stock/lise-sinif-soft.jpg"
      />

      {KURS_PROGRAM_GROUPS.map((g, gi) => (
        <section className={`section${gi % 2 === 1 ? ' section--alt' : ''}`} key={g.title}>
          <div className="shell">
            <SectionHead overline={`0${gi + 1}`} title={g.title} />
            <div
              className="grid"
              style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))' }}
            >
              {g.slugs.map(getProgram).map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <Link to={`/kurs/programlar/${p.slug}`} className="tile" style={{ height: '100%' }}>
                    <div className="tile__media">
                      <img src={p.image} alt={p.title} loading="lazy" />
                    </div>
                    <div className="tile__body">
                      <span className="tile__eyebrow">{p.publisher}</span>
                      <h3 className="tile__title">{p.title}</h3>
                      <p className="tile__text">{p.short}</p>
                      <div className="tile__meta">
                        <span className="chip chip--accent">{p.hours}</span>
                        {p.scope.slice(0, 2).map((s) => (
                          <span className="chip" key={s}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="tile__foot">
                      <span className="linkarrow">Detayları Gör</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="shell">
          <SectionHead
            overline="Karşılaştırma"
            title="Programlara genel bakış"
            lede="Haftalık ders saatleri ve kullanılan yayınlar."
          />
          <Reveal>
            <table className="schedule">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Yayın</th>
                  <th style={{ textAlign: 'right' }}>Ders Saati</th>
                </tr>
              </thead>
              <tbody>
                {KURS_PROGRAMS.map((p) => (
                  <tr key={p.slug}>
                    <td>
                      <Link to={`/kurs/programlar/${p.slug}`}>{p.title}</Link>
                    </td>
                    <td>{p.publisher}</td>
                    <td>{p.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CTA
        overline="Kayıt için müsait"
        title="Hangi program sana uygun?"
        text="Ücretsiz ön görüşmede seviyeni belirleyip doğru programa yönlendiriyoruz."
        bg="/img/kurs-bina.jpg"
        actions={
          <>
            <Btn to="/kurs/iletisim" variant="accent">
              Ücretsiz Ön Görüşme
            </Btn>
            <Btn to="/kurs/rehberlik" variant="light">
              Rehberlik
            </Btn>
          </>
        }
      />
    </>
  )
}

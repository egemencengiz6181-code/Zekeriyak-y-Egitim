import { useState } from 'react'

// Statik içerik — bileşen dışında tutularak her render'da yeniden oluşması önlenir
const SCHOOLS = ['Anaokulu', 'İlkokul', 'Ortaokul', 'Lise']

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <div className="page">
      <div className="frame" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <span className="watermark" aria-hidden="true">ZE</span>

      <header className="header reveal" style={{ '--d': '0ms' }}>
        <a className="brand" href="/" aria-label="Zekeriyaköy Eğitim — Ana sayfa">
          <span className="monogram">ZE</span>
          <span className="wordmark">
            Zekeriyaköy <em>Eğitim</em>
          </span>
        </a>
        <span className="location">İstanbul · Zekeriyaköy</span>
      </header>

      <main className="main">
        <p className="overline reveal" style={{ '--d': '120ms' }}>
          ZEKERİYAKÖY EĞİTİM KURUMLARI
        </p>

        <h1 className="headline">
          <span className="reveal" style={{ '--d': '220ms' }}>Çok</span>{' '}
          <em className="reveal" style={{ '--d': '320ms' }}>yakında</em>
          <span className="dot reveal" style={{ '--d': '400ms' }}>.</span>
        </h1>

        <p className="lede reveal" style={{ '--d': '480ms' }}>
          Köklü bir eğitim anlayışını çağdaş bir vizyonla buluşturuyoruz.
          Okullarımız ve programlarımızla ilgili detayları çok yakında
          burada paylaşacağız.
        </p>

        <div className="schools reveal" style={{ '--d': '600ms' }}>
          <span className="schools-label">OKULLARIMIZ</span>
          <ul className="schools-list">
            {SCHOOLS.map((school) => (
              <li key={school}>{school}</li>
            ))}
          </ul>
        </div>

        <div className="notify reveal" style={{ '--d': '720ms' }}>
          {submitted ? (
            <p className="notify-success" role="status">
              Teşekkürler — açılış duyurularımızdan ilk siz haberdar olacaksınız.
            </p>
          ) : (
            <form className="notify-form" onSubmit={handleSubmit}>
              <label className="visually-hidden" htmlFor="email">
                E‑posta adresiniz
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="E‑posta adresiniz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">Haber Ver</button>
            </form>
          )}
          <p className="notify-hint">Açılış duyurularından ilk siz haberdar olun.</p>
        </div>
      </main>

      <footer className="footer reveal" style={{ '--d': '840ms' }}>
        <span>© 2026 Zekeriyaköy Eğitim Kurumları</span>
        <a href="mailto:info@zekeriyakoyegitim.com">info@zekeriyakoyegitim.com</a>
      </footer>
    </div>
  )
}

export default App

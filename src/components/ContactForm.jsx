import { useState } from 'react'
import { Btn } from './ui.jsx'
import { trackLead } from '../lib/leadTracking.js'

/**
 * İletişim / ön başvuru formu.
 * Backend bağlanana kadar gönderim yerel olarak doğrulanır.
 * `kurum`: dönüşümde basılacak kurum adı ya da seçilen konudan adı döndüren fonksiyon.
 */
export default function ContactForm({
  kurum,
  title = 'Bize yazın',
  subjectOptions,
  levelOptions,
  submitLabel = 'Mesaj Gönder',
  note = 'Formu gönderdiğinizde kayıt birimimiz en kısa sürede sizinle iletişime geçer.',
}) {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    // Backend bağlandığında aşağıdakiler yalnızca başarılı yanıttan sonra çalışmalı.
    setSent(true)
    trackLead({
      kurum: typeof kurum === 'function' ? kurum(data.get('subject')) : kurum,
      phone: data.get('phone'),
      email: data.get('email'),
    })
  }

  if (sent) {
    return (
      <div className="stack">
        <h3>{title}</h3>
        <p className="form__success" role="status">
          Teşekkürler — talebiniz bize ulaştı. En kısa sürede sizinle iletişime geçeceğiz.
        </p>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>{title}</h3>
      <div className="form__row form__row--2">
        <div className="field">
          <label htmlFor="cf-name">Ad Soyad</label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">Telefon</label>
          <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
      </div>

      <div className="form__row form__row--2">
        <div className="field">
          <label htmlFor="cf-mail">E-posta</label>
          <input id="cf-mail" name="email" type="email" required autoComplete="email" />
        </div>
        {levelOptions ? (
          <div className="field">
            <label htmlFor="cf-level">Sınıf / Kademe</label>
            <select id="cf-level" name="level" defaultValue="">
              <option value="" disabled>
                Seçiniz
              </option>
              {levelOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ) : (
          <div className="field">
            <label htmlFor="cf-subject">Konu</label>
            <select id="cf-subject" name="subject" defaultValue="">
              <option value="" disabled>
                Seçiniz
              </option>
              {(subjectOptions || ['Kayıt', 'Burs', 'Program bilgisi', 'Diğer']).map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-msg">Mesajınız</label>
        <textarea id="cf-msg" name="message" required />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <Btn type="submit" variant="solid">
          {submitLabel}
        </Btn>
        <p className="form__note" style={{ maxWidth: '38ch' }}>
          {note}
        </p>
      </div>
    </form>
  )
}

/**
 * Form dönüşümlerini GTM dataLayer'a iletir.
 * Ham telefon, e-posta, ad soyad ve mesaj içeriği dataLayer'a ASLA yazılmaz.
 */

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Ülke kodlu, sadece rakamlardan oluşan numara (905321234567); geçersizse null. */
export function normalizePhone(raw) {
  const text = String(raw ?? '').trim()
  let digits = text.replace(/\D/g, '')
  const international = text.startsWith('+') || digits.startsWith('00')
  digits = digits.replace(/^0+/, '')

  // +90 (0532) ... yazımı
  if (/^900\d{10}$/.test(digits)) digits = `90${digits.slice(3)}`
  if (/^90\d{10}$/.test(digits)) return digits
  if (international) return /^(?!90)\d{8,15}$/.test(digits) ? digits : null
  return /^\d{10}$/.test(digits) ? `90${digits}` : null
}

export function normalizeEmail(raw) {
  return String(raw ?? '').replace(/\s/g, '').toLowerCase()
}

/** Google eşleştirmesi: yalnızca gmail/googlemail adreslerinde @ öncesi noktalar silinir. */
export function normalizeEmailForGoogle(raw) {
  const email = normalizeEmail(raw)
  const [local, domain] = email.split('@')
  return domain === 'gmail.com' || domain === 'googlemail.com'
    ? `${local.replaceAll('.', '')}@${domain}`
    : email
}

async function buildUserData({ phone, email }) {
  const data = {}
  const digits = normalizePhone(phone)
  if (digits) {
    data.phone_sha256_e164 = await sha256(`+${digits}`)
    data.phone_sha256_digits = await sha256(digits)
  }
  // Boş e-posta hash'lenmez, alanlar hiç gönderilmez.
  if (normalizeEmail(email)) {
    data.email_sha256 = await sha256(normalizeEmail(email))
    data.email_sha256_google = await sha256(normalizeEmailForGoogle(email))
  }
  return data
}

/**
 * Yalnızca form BAŞARIYLA gönderildikten sonra çağrılmalı.
 * Sonrasında yönlendirme yapılacaksa önce bu çağrı beklenmeli (await).
 */
export async function trackLead({ kurum, phone, email }) {
  let userData = {}
  try {
    userData = await buildUserData({ phone, email })
  } catch {
    // crypto.subtle yalnızca HTTPS/localhost'ta var; dönüşüm yine de sayılsın.
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ lead_user_data: null }) // önceki kullanıcı verisini temizler
  window.dataLayer.push({ event: 'generate_lead', kurum, lead_user_data: userData })
}

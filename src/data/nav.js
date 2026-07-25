import { OKUL_NAV } from './okul.js'
import { KURS_NAV } from './kurs.js'

export const GROUP_NAV = [
  { label: 'Ana Sayfa', to: '/' },
  {
    label: 'Kurumlarımız',
    to: '/kurumlarimiz',
    children: [
      {
        label: 'Tarabya Yıldız Koleji',
        to: '/okul',
        desc: 'Anaokulu · İlkokul · Ortaokul — çift dilli kolej eğitimi',
      },
      {
        label: 'Zekeriyaköy Nazmi Arıkan Fen Bilimleri',
        to: '/kurs',
        desc: '7 – 12. sınıf ve mezun — LGS & YKS hazırlık',
      },
    ],
  },
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'İletişim', to: '/iletisim' },
]

/** Bağlama göre ana menü tanımı. */
export const NAV_BY_CONTEXT = {
  grup: GROUP_NAV,
  okul: OKUL_NAV,
  kurs: KURS_NAV,
}

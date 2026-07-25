/**
 * Kurum grubuna ait ortak bilgiler.
 * Tüm iletişim verileri kurumların resmî sitelerinden alınmıştır.
 */

export const GROUP = {
  name: 'Zekeriyaköy Eğitim Kurumları',
  short: 'Zekeriyaköy Eğitim',
  tagline: 'Okul öncesinden üniversiteye, tek çatı altında bir eğitim yolculuğu.',
  region: 'Sarıyer · İstanbul',
  email: 'info@tarabyayildiz.com',
  intro:
    'Zekeriyaköy Eğitim Kurumları; bir yanda okul öncesinden ortaokula uzanan çift dilli kolej eğitimini, diğer yanda otuz yıla yaklaşan sınav hazırlık geleneğini aynı çatı altında buluşturur. Aynı yönetim anlayışı, aynı akademik disiplin, iki farklı uzmanlık.',
}

export const OKUL = {
  key: 'okul',
  base: '/okul',
  name: 'Tarabya Yıldız Koleji',
  shortName: 'Tarabya Yıldız',
  kicker: 'Okul · K12',
  type: 'Anaokulu · İlkokul · Ortaokul',
  logo: '/img/tarabya-logo.png',
  logoDark: '/img/tarabya-logo-navy.png',
  photo: '/img/okul-bina.jpg',
  photoSoft: '/img/okul-bina-soft.jpg',
  phone: '0 (212) 286 20 30',
  phoneHref: 'tel:+902122862030',
  email: 'info@tarabyayildiz.com',
  address:
    'Ferahevler Mahallesi, Nuri Paşa Caddesi No: 113/1, Sarıyer / İstanbul',
  addressShort: 'Ferahevler Mah. Nuri Paşa Cad. No:113/1',
  district: 'Sarıyer / İstanbul',
  instagram: 'https://www.instagram.com/tarabyaschools/',
  instagramLabel: '@tarabyaschools',
  mapQuery:
    'Ferahevler%20Mahallesi%20Nuri%20Pa%C5%9Fa%20Caddesi%20113%20Sar%C4%B1yer%20%C4%B0stanbul',
  summary:
    'Her öğrencinin kendi yıldızını keşfettiği; çift dilli, proje tabanlı ve öğrenci merkezli bir kolej.',
}

export const KURS = {
  key: 'kurs',
  base: '/kurs',
  name: 'Zekeriyaköy Nazmi Arıkan Fen Bilimleri',
  shortName: 'Fen Bilimleri',
  kicker: 'Kurs · LGS & YKS',
  type: '7 – 12. Sınıf · Mezun',
  logo: '/img/fen-logo.webp',
  photo: '/img/kurs-bina.jpg',
  photoSoft: '/img/kurs-bina-soft.jpg',
  phone: '0212 201 58 48',
  phoneHref: 'tel:+902122015848',
  email: 'zekeriyakoyfenbilimleri@gmail.com',
  address:
    'Uskumruköy, Zekeriyaköy Mahallesi, Kilyos Caddesi No: 238/2, Sarıyer / İstanbul',
  addressShort: 'Zekeriyaköy Mah. Kilyos Cad. No: 238/2',
  district: 'Sarıyer / İstanbul',
  instagram: 'https://www.instagram.com/zekeriyakoyfenbilimleri',
  instagramLabel: '@zekeriyakoyfenbilimleri',
  mapQuery: 'Kilyos%20Caddesi%20238%2F2%20Zekeriyak%C3%B6y%20Sar%C4%B1yer%20%C4%B0stanbul',
  summary:
    '1995’ten bu yana Sarıyer’de LGS ve YKS hazırlığı: bireysel takip, küçük gruplar, kanıtlanmış başarı.',
}

export const INSTITUTIONS = [OKUL, KURS]

export const GROUP_STATS = [
  { value: '1995', label: 'Kuruluş' },
  { value: '15', label: 'Eğitim Kurumu' },
  { value: '2', label: 'Kampüs' },
  { value: 'K12+', label: 'Kademe Aralığı' },
]

export const GROUP_PRINCIPLES = [
  {
    num: '01',
    title: 'Öğretmen kökenli yönetim',
    text: 'Yönetim kurulumuz tamamen öğretmen kökenli eğitimcilerden oluşur. Kararlar sınıfın içinden, sahadan gelen deneyimle alınır.',
  },
  {
    num: '02',
    title: 'Sınav hazırlığında uzmanlık',
    text: 'Dershanecilikten gelen güçlü akademik birikim, kolej modelimize doğrudan entegre edilmiştir. LGS ve YKS hazırlığı temel uzmanlık alanımızdır.',
  },
  {
    num: '03',
    title: 'Bireye özel yol haritası',
    text: 'Her öğrenci için ölçme-değerlendirme verilerine dayanan bireysel gelişim profili oluşturulur; destek planları bu profile göre kurgulanır.',
  },
  {
    num: '04',
    title: 'Bütüncül takip',
    text: 'Okul öncesinden üniversite tercihine kadar öğrencinin akademik yolculuğu kesintisiz biçimde izlenir ve aileyle birlikte planlanır.',
  },
]

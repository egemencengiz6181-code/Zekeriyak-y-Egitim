/**
 * Tarabya Yıldız Koleji — sayfa içerikleri.
 * Kaynak: tarabyayildiz.k12.tr (Türkçe sayfalar)
 */

export const OKUL_NAV = [
  { label: 'Ana Sayfa', to: '/okul' },
  {
    label: 'Kurumsal',
    to: '/okul/hakkimizda',
    children: [
      { label: 'Hakkımızda', to: '/okul/hakkimizda', desc: 'Eğitim anlayışımız, öğrenme modelimiz ve takip sistemimiz' },
      { label: 'Okul Kuralları', to: '/okul/okul-kurallari', desc: 'Temel eğitim ilkeleri, günlük akış ve işleyiş' },
      { label: 'Kampüs Olanakları', to: '/okul/kampus-olanaklari', desc: 'Yemek, sağlık, ulaşım ve ebeveyn atölyeleri' },
      { label: 'Fiziki Yapı', to: '/okul/fiziki-yapi', desc: 'Derslikler, laboratuvarlar, spor ve sanat alanları' },
      { label: 'Atatürk Köşesi', to: '/okul/ataturk-kosesi', desc: 'Cumhuriyet ve çağdaş eğitim anlayışımız' },
      { label: 'Sık Sorulan Sorular', to: '/okul/sss', desc: 'Merak edilenlere kurumsal yanıtlarımız' },
    ],
  },
  {
    label: 'Akademik',
    to: '/okul/akademik',
    children: [
      { label: 'Akademik Yapı', to: '/okul/akademik', desc: 'Kademelerimize genel bakış' },
      { label: 'Okul Öncesi', to: '/okul/okul-oncesi', desc: 'Anaokulu programı ve yaşam atölyeleri' },
      { label: 'İlkokul', to: '/okul/ilkokul', desc: '1–4. sınıf: güçlü akademik temel' },
      { label: 'Ortaokul', to: '/okul/ortaokul', desc: '5–8. sınıf: LGS hazırlığı ve proje tabanlı öğrenme' },
      { label: 'Çift Dilli Eğitim', to: '/okul/cift-dilli-egitim', desc: 'Bilingual Education Program & Communication English' },
    ],
  },
  { label: 'Kayıt & Burs', to: '/okul/kayit-burs' },
  { label: 'İletişim', to: '/okul/iletisim' },
]

export const OKUL_HERO = {
  eyebrow: 'Tarabya Yıldız Koleji',
  title: ['Sınıfın ötesinde', 'bir eğitim.'],
  lede: 'Her öğrencinin kendi yıldızını keşfedeceği bir öğrenme yolculuğu. Çift dilli, multidisipliner ve proje tabanlı eğitim anlayışımızla akademik başarıyı; düşünme becerileri, sosyal farkındalık ve çok yönlü gelişimle birlikte ele alıyoruz.',
  facts: [
    { value: '15+', label: 'Yıl Deneyim' },
    { value: '18', label: 'Sınıf Mevcudu (maks.)' },
    { value: '3', label: 'Kademe' },
  ],
}

export const OKUL_INTRO = {
  overline: 'Biz Kimiz?',
  title: 'Deneyimle büyüyen nesiller',
  paragraphs: [
    'Tarabya Yıldız Koleji, her öğrencinin kendi yıldızını keşfedeceği bir öğrenme yolculuğu sunar. Eğitim anlayışımız; yalnızca akademik başarıyı değil, aynı zamanda düşünme becerilerini, sosyal farkındalığı ve çok yönlü gelişimi merkeze alır.',
    'Çift dilli ve multidisipliner eğitim sistemimizle öğrencilerimizi Türkçe ve İngilizceyi doğal bir ortamda kullanan, kendini uluslararası düzeyde ifade edebilen bireyler olarak geleceğe hazırlarız. Aktif öğrenme ve proje tabanlı uygulamalar sayesinde öğrencilerimiz sadece bilgi edinmez; araştırır, üretir ve analitik düşünme alışkanlığı kazanır.',
    'Modern kampüsümüz ile sanat, spor ve teknoloji alanlarında sunduğumuz zengin olanaklarla her çocuğun potansiyelini ortaya çıkarabileceği güçlü bir eğitim ortamı sunarız.',
  ],
}

export const OKUL_LEVELS = [
  {
    slug: 'okul-oncesi',
    to: '/okul/okul-oncesi',
    glyph: '✦',
    eyebrow: 'Anaokulu',
    title: 'Okul Öncesi',
    ages: '3 – 6 yaş',
    text: 'Çocukların bireysel farklarını ve gelişim düzeylerini dikkate alan, çağdaş eğitim yaklaşımlarını harmanlayan, etkin ve deneyime dayalı bir öğretim modeli uygulanır.',
    image: '/img/stock/okul-oncesi.jpg',
    imageSoft: '/img/stock/okul-oncesi-soft.jpg',
    tags: ['Montessori', 'Reggio Emilia', 'High Scope', 'Çoklu Zekâ'],
  },
  {
    slug: 'ilkokul',
    to: '/okul/ilkokul',
    glyph: '✧',
    eyebrow: '1 – 4. Sınıf',
    title: 'İlkokul',
    ages: '1 – 4. sınıf',
    text: 'Öğrenci merkezli, uygulamalı, proje tabanlı ve bütüncül bir öğretim yöntemi benimsenir. Millî Eğitim müfredatı modern yaklaşımlarla zenginleştirilir.',
    image: '/img/stock/ilkokul.jpg',
    imageSoft: '/img/stock/ilkokul-soft.jpg',
    tags: ['Maks. 18 kişi', 'Günlük İngilizce', 'Birebir etüt', 'Sanat & spor'],
  },
  {
    slug: 'ortaokul',
    to: '/okul/ortaokul',
    glyph: '✶',
    eyebrow: '5 – 8. Sınıf',
    title: 'Ortaokul',
    ages: '5 – 8. sınıf',
    text: 'Ezberden uzak, öğrenci merkezli, üst düzey bilişsel ve 21. yüzyıl becerilerini geliştiren aktif bir öğrenme ortamı sunulur. 5. sınıftan itibaren kademeli LGS hazırlığı yürütülür.',
    image: '/img/stock/sinif-ders.jpg',
    imageSoft: '/img/stock/sinif-ders-soft.jpg',
    tags: ['LGS hazırlık', 'CEFR B1–B2', 'Cambridge', 'Proje tabanlı'],
  },
]

export const OKUL_WHY = [
  {
    num: '01',
    title: 'Bireysel potansiyel odaklı eğitim',
    text: 'Her çocuk farklıdır. Öğrencilerin ilgi alanlarını erken yaşta keşfeder, onları kişiselleştirilmiş öğrenme yollarıyla destekleriz.',
  },
  {
    num: '02',
    title: 'Çift dilli eğitim sistemi',
    text: 'Türkçe ve İngilizce eğitim, çocuklarımızın iletişim gücünü ve dünya vatandaşlığı becerilerini erken yaşta geliştirmeyi hedefler.',
  },
  {
    num: '03',
    title: 'Uygulama tabanlı öğrenme',
    text: 'Öğrenciler bilgiyi ezberlemez, üretir. Atölye çalışmaları ve deneysel öğrenme alanlarında aktif öğrenme deneyimi sunarız.',
  },
  {
    num: '04',
    title: 'Kişisel gelişimi güçlendiren kulüpler',
    text: 'Akademik başarının yanı sıra girişimcilik ve sanat kulüpleriyle karakter gelişimini destekliyoruz.',
  },
  {
    num: '05',
    title: 'Uzman eğitim kadrosu',
    text: 'Her biri kendi alanında deneyimli, yenilikçi ve çocuklara ilham veren öğretmenlerimizle öğrencilerimize yol arkadaşlığı yapıyoruz.',
  },
  {
    num: '06',
    title: 'İlham veren kampüs',
    text: 'Tarabya’nın doğayla iç içe konumunda yer alan kampüsümüz; güvenli, modern ve ilham verici bir öğrenme ortamı sunar.',
  },
]

export const OKUL_ABOUT = {
  intro:
    'Tarabya Yıldız Koleji olarak; her öğrencinin kendi yıldızını keşfedeceği bir öğrenme yolculuğu sunuyoruz. Ulu Önder Mustafa Kemal Atatürk’ün “Eğitimdir ki, bir milleti ya özgür, bağımsız, şanlı bir topluluk halinde yaşatır; ya da esaret ve sefalete terk eder.” sözünü rehber alarak; bilgi ve teknoloji çağının ihtiyaçlarını karşılayan, yenilikçi, kapsayıcı ve öğrenci odaklı bir eğitim tasarlıyoruz.',
  blocks: [
    {
      title: 'Neden Tarabya Yıldız?',
      items: [
        {
          k: 'Öğrenci merkezli yaklaşım',
          v: 'Her bireyin öğrenme tarzına uygun, kişiselleştirilmiş eğitim planlarıyla öğrencilerimizin bireysel kapasitesini keşfetmesine ve en etkili şekilde kullanmasına rehberlik ediyoruz.',
        },
        {
          k: 'Multidisipliner / çift dilli eğitim',
          v: 'Türkçe ve İngilizceyi iç içe işleyen; farklı derslerin konularını İngilizce ile entegre eden tematik ve doğal öğrenim ortamlarıyla dil sadece öğretilmez, yaşamın bir parçası olarak benimsenir.',
        },
        {
          k: 'Uygulama tabanlı süreçler',
          v: 'Proje tabanlı öğrenme, atölye aktiviteleri ve 21. yüzyıl becerilerini merkeze alan ders işleyişiyle öğrenciler bilgiyi sadece öğrenmekle kalmaz; analog ve dijital dünya arasında bağ kurarak üretir.',
        },
      ],
    },
    {
      title: 'Sınıf düzeylerinde öğrenme',
      items: [
        {
          k: 'Anaokulu & İlkokul',
          v: 'Montessori, Reggio Emilia, High Scope ve Çoklu Zekâ Kuramı gibi çağdaş eğitim modellerinden beslenen öğrenme ortamlarımız ve etkinliklerimiz, çocukların merak, ifade ve keşif yolculuğunu destekler.',
        },
        {
          k: 'Ortaokul',
          v: 'Proje ve etkinliklerle desteklenmiş disiplinlerarası ders yapısı içinde öğrenciler eleştirel düşünme, sosyal sorumluluk ve akademik başarıyı bir arada geliştirir.',
        },
      ],
    },
    {
      title: 'Destek ve takip sistemi',
      items: [
        {
          k: 'Akademik takip',
          v: 'Öğrencilerimize düzenli formatif (biçimlendirici) taramalar uyguluyor; sonuçlara göre bireysel etüt programları oluşturuyoruz. “Tam Öğrenme” modeli yaklaşımımızla öğrenme eksiklerini hızlıca tespit edip çözüme ulaştırıyoruz.',
        },
        {
          k: 'Rehberlik & veli katılımı',
          v: 'Eğitim sürecinin her aşamasında hem öğrenci hem veliye özel rehberlik desteği sunar; ebeveyn seminerleriyle eğitim yolculuğunu birlikte kurgularız.',
        },
      ],
    },
    {
      title: 'Veli iletişimi',
      items: [
        {
          k: 'Düzenli bilgilendirme ve geri bildirim',
          v: 'Formatif değerlendirme sonuçları, gelişim raporları ve öğrenci-veli görüşmeleriyle velilere sürekli şeffaf bilgi akışı sağlanır.',
        },
        {
          k: 'Ebeveyn atölyeleri',
          v: 'Aralık, Mart ve Mayıs aylarında gerçekleşen seminerlerle öfke yönetimi, iletişim ve bağ kurma gibi konularda aktif katılım davet edilir.',
        },
        {
          k: 'Ortak katılımlı etkinlikler',
          v: 'Okul içi şenlikler, kültür gezileri, proje fuarları ve sosyal sorumluluk aktivitelerinde veli desteği teşvik edilir.',
        },
        {
          k: 'Ortaokul & LGS sürecinde takip',
          v: 'Öğrencilerin deneme sonuçları ve kişiye özel akademik yol haritaları aileyle paylaşılır; birlikte strateji oluşturulur.',
        },
      ],
    },
  ],
  closing:
    'Tarabya Yıldız Koleji’nde her öğrenci kendi yıldızını keşfeder.',
}

export const OKUL_PRESCHOOL = {
  title: 'Okul Öncesi',
  glyph: '✦',
  lede: 'Okul öncesi eğitimimiz; çocukların zengin öğrenme deneyimleri aracılığıyla bütün gelişim alanlarının desteklenmesini ve bir üst eğitim basamağına güçlü şekilde hazırlanmasını amaçlar.',
  body: [
    'Okul öncesi döneme yönelik olarak alanda birçok farklı program yaklaşımı bulunmaktadır: Proje Yaklaşımı, Montessori, Reggio Emilia, High Scope, Head Start, Gymboree, Gems (Great Explorations in Math and Science) ve PYP (Primary Years Programme). Programların genel amacı, okul öncesi eğitim kurumlarına devam eden çocukların zengin öğrenme deneyimleri aracılığıyla bütün gelişim alanlarının desteklenmesi ve bir üst eğitim basamağına hazırlanmasıdır.',
    'Tarabya Yıldız Anaokulu; uygun öğrenme ortamı sağlanmış açık ve kapalı alan sınıfları, alanında uzman öğretmenleri ve modern öğrenme materyalleri ile çocuğun merak ve keşif duygusunu pekiştirmeyi, kendisini ifade edebileceği alanlar oluşturarak sosyal ve duygusal gelişimini desteklemeyi hedefler.',
  ],
  principles: [
    'Öğrencilerimizin sosyal ve duygusal gelişim planları bu modellerden ilham alınarak hazırlanmıştır.',
    'Bu yaklaşım, çocuğu bir “birey” olarak kabul eder ve gelişiminin önündeki duvarların kaldırılmasını esas alır.',
    'Çocuklara kendini ifade etme, keşfetme, sorgulama, deneme ve öğrenme becerileri uygun öğrenme ortamları hazırlanarak kazandırılır.',
    'Böylece çocuklar önlerindeki engelleri aşma becerisine sahip olurlar.',
  ],
  workshops: [
    'Sanat Atölyesi',
    'Mutfak Sanatları Atölyesi',
    'Müzik Atölyesi',
    'Doğa ve Ekoloji Atölyesi',
    'Teknoloji Atölyesi',
    'Etkili Konuşma ve İletişim Atölyesi',
    'Bilim Atölyesi',
    'Drama ve Sahne Sanatları Atölyesi',
  ],
  faq: [
    {
      q: 'Okul öncesi eğitim saatleri nedir?',
      a: 'Hafta içi her gün 08:30 – 16:00 saatleri arasında eğitim verilmektedir. İsteğe bağlı erken giriş ve geç çıkış programları da mevcuttur.',
    },
    {
      q: 'Çift dilli eğitim nasıl uygulanıyor?',
      a: 'Her sınıfta Türkçe ve İngilizce konuşan öğretmenlerimiz bulunur. Günlük etkinliklerin yarısı İngilizce olarak sürdürülür, çocuklar dili doğal akışta öğrenir.',
    },
    {
      q: 'Oyun temelli öğrenme nedir?',
      a: 'Çocukların keşfederek, deneyimleyerek öğrendiği bir modeldir. Oyun, hem akademik hem sosyal gelişimin temel aracıdır.',
    },
    {
      q: 'Veliler eğitim sürecine nasıl dâhil ediliyor?',
      a: 'Okulumuzda veliler, öğrencinin akademik ve kişisel gelişimini destekleyen aktif bir paydaş olarak görülür. Düzenli veli toplantıları, dijital iletişim platformlarımız ve rehberlik birimimiz ile çocuğun gelişimini hem okul hem de aile ortamında sürdürülebilir kılmayı amaçlıyoruz.',
    },
  ],
  meals:
    'Anaokulumuzda sabah kahvaltısı, öğle yemeği ve ikindi kahvaltısı olmak üzere iki ara öğün ve bir ana öğün yemek servisi bulunur.',
}

export const OKUL_PRIMARY = {
  title: 'İlkokul',
  glyph: '✧',
  lede: 'Güçlü bir akademik temelin yanında, öğrencilerimizin öğrenmeyi yaşam boyu süren bir yolculuk olarak benimsemelerini sağlayan bir anlayışla tasarlandı.',
  body: [
    'Tarabya Yıldız Koleji ilkokul programı; güçlü bir akademik temelin yanında, öğrencilerimizin öğrenmeyi yaşam boyu süren bir yolculuk olarak benimsemelerini sağlayan anlayışla tasarlanmıştır.',
    'Millî Eğitim Bakanlığı müfredatını modern eğitim yaklaşımlarıyla zenginleştiriyor; disiplinlerarası projeler, uluslararası standartlarda İngilizce eğitimi, bilim uygulamaları, sanat ve spor etkinlikleriyle öğrencilerimize sadece bilgi değil, aynı zamanda keşfetme ve üretme tutkusu kazandırıyoruz.',
    'Bu süreçte öğrencilerimiz akademik gelişimlerinin ötesinde; duygusal, sosyal ve etik değerlerini güçlendirerek sorumluluk duygusu yüksek, yenilikçi ve yaşam boyu öğrenmeye açık bireyler olarak hayata hazırlanırlar.',
  ],
  program: [
    {
      num: '01',
      title: 'Bireysel gelişim takibi ve potansiyel keşfi',
      text: 'Öğrencinin gelişimi düzenli olarak takip edilir; güçlü yönleri ve desteklenmesi gereken alanları belirlenir.',
    },
    {
      num: '02',
      title: 'Öğrenciye özgü farklılaştırılmış öğretim',
      text: 'Her çocuğun öğrenme hızı, ilgisi ve ihtiyacı dikkate alınarak öğretim süreçleri planlanır.',
    },
    {
      num: '03',
      title: 'Kültürel donanım ve estetik anlayış',
      text: 'Öğrencilerin yalnızca akademik değil, kültürel ve sanatsal yönlerden de gelişmesi hedeflenir.',
    },
    {
      num: '04',
      title: 'Yoğun İngilizce programı',
      text: 'İngilizce dil gelişimi erken yaşlardan itibaren güçlü ve sistemli bir programla desteklenir.',
    },
    {
      num: '05',
      title: '4. sınıfta alan öğretmenleri ile dersler',
      text: 'Öğrenciler üst kademeye geçiş sürecine, alan öğretmenleriyle yapılan derslerle hazırlanır.',
    },
  ],
  courses:
    'Temel derslerin yanında Resim, Müzik, Modern Dans, Halk Oyunları, Beden Eğitimi, Satranç, Yüzme, Robotik Kodlama ve Sosyal Etkinlik dersleri sunulmaktadır.',
  tracking:
    'Yıl boyunca 4. sınıf öğrencilerimize altı tarama sınavı yapılmaktadır. Taramalar rehberlik birimi ve sınıf öğretmenleri tarafından analiz edilerek öğrencilerin gelişmesi gereken yönleri belirlenir ve buna uygun ek etütler planlanır.',
  faq: [
    {
      q: 'Sınıf mevcutları kaç kişidir?',
      a: 'Her sınıf maksimum 18 öğrenciliktir. Böylece öğretmenlerimiz her öğrenciye bireysel ilgi gösterebilir.',
    },
    {
      q: 'İngilizce eğitimi hangi seviyededir?',
      a: 'İngilizce dersleri günlük olarak işlenir. Konuşma, yazma ve anlama becerileri dengeli şekilde geliştirilir.',
    },
    {
      q: 'Akademik destek programınız var mı?',
      a: 'Evet. Ekstra destek gerektiren öğrenciler için birebir etüt ve küçük grup çalışmaları düzenlenmektedir.',
    },
    {
      q: 'Sanat ve spor etkinlikleri zorunlu mu?',
      a: 'Tüm öğrenciler yıl boyunca en az bir sanat ve bir spor etkinliğine aktif olarak katılır. Bu alanlarda yeteneklerini keşfetmeleri teşvik edilir.',
    },
  ],
}

export const OKUL_MIDDLE = {
  title: 'Ortaokul',
  glyph: '✶',
  lede: 'Bu dönemi sadece sınavlara hazırlık olarak değil; düşünme, üretme ve sorumluluk alma dönemi olarak ele alıyoruz.',
  body: [
    'Ortaokul döneminde öğrenciler hem birey olarak kimliklerini keşfeder hem de akademik olarak önemli bir hazırlık sürecine girer. Tarabya Yıldız’da bu dönemi sadece sınavlara hazırlık olarak değil; düşünme, üretme ve sorumluluk alma dönemi olarak ele alıyoruz.',
    'Zenginleştirilmiş akademik programımızda proje bazlı öğrenme, eleştirel düşünme, ileri düzey İngilizce, disiplinlerarası bağlantılar ve sosyal sorumluluk projeleri yer alır.',
    'Amacımız; özgüveni yüksek, hedef belirleyebilen, çözüm odaklı genç bireyler yetiştirmektir.',
  ],
  program: [
    {
      num: '01',
      title: 'Sosyal, duygusal, fiziksel ve akademik donanım',
      text: 'Öğrencinin bütünsel gelişimi merkeze alınır.',
    },
    {
      num: '02',
      title: 'Bilimsel araştırma ve geliştirme uygulamaları',
      text: 'Merak eden, araştıran ve üreten öğrenci profili desteklenir.',
    },
    {
      num: '03',
      title: 'Öğrenciye özgü gelişim takibi',
      text: 'Öğrencinin gelişim süreci bireysel olarak izlenir ve yönlendirilir.',
    },
    {
      num: '04',
      title: 'Disiplinlerarası 21. yüzyıl becerileri',
      text: 'Problem çözme, iletişim, iş birliği ve üretkenlik becerileri geliştirilir.',
    },
    {
      num: '05',
      title: 'CEF-B2 düzeyi İngilizce ve 2. yabancı dil',
      text: 'Dil eğitimi güçlü bir yabancı dil altyapısı oluşturacak şekilde yapılandırılır.',
    },
    {
      num: '06',
      title: '7 – 8. sınıf LGS hazırlık',
      text: 'Öğrenciler sınav sürecine akademik takip ve düzenli çalışma programlarıyla hazırlanır.',
    },
  ],
  daily:
    'Okulumuz hafta içleri 08.50’de başlar, 16.00’da sona erer. Dersler 40 dakikadır ve öğrencilerimiz gün içinde toplam sekiz ders görür. Günlük ders programı 7+1 sistemine göre hazırlanır; sekizinci ders saati 6, 7 ve 8. sınıflar için etüt olarak uygulanır.',
  cambridge: {
    title: 'Cambridge Uluslararası Program',
    text: 'İngilizce derslerimizde, 160’tan fazla ülkede geçerliliği olan Cambridge Uluslararası Program uygulanmaktadır.',
    items: [
      { k: 'Skills', v: 'Konuşma, yazma, dinleme ve okuma becerileri birlikte geliştirilir.' },
      { k: 'Main Course', v: 'Dil bilgisi altyapısı sistemli biçimde güçlendirilir.' },
      { k: 'Çift Dilli Eğitim', v: 'Çok yönlü ve aktif öğrenme yaklaşımıyla dil kullanımı desteklenir.' },
    ],
  },
  lgs: {
    title: 'LGS sınav hazırlığı',
    text: '8. sınıf sınav hazırlık grubu öğrencilerimize yıl boyunca deneme sınavları uygulanır. LGS’ye bir hafta kala hazırlık kampı başlatılır; her gün deneme sınavı uygulanır, sonrasında etütlerle hatalı sorular analiz edilir ve eksik bilgiler tamamlanır.',
    items: [
      { k: 'Hazırlık kampı', v: 'Yoğunlaştırılmış çalışma programı ile öğrencilerin sınava son hafta daha kontrollü hazırlanması sağlanır.' },
      { k: 'Etüt ve soru analizi', v: 'Sınav sonrası etütlerle hatalı sorular incelenir ve eksik bilgiler tamamlanır.' },
      { k: 'Kişiye özel yayınlar', v: 'Öğrenciye özel hazırlanan soru bankaları ve sıfır hata kitapçıkları yıl içinde planlı şekilde teslim edilerek öğretmen eşliğinde çözülür.' },
    ],
  },
  tracking:
    'Yıl boyunca 5, 6 ve 7. sınıf öğrencilerimize altı adet tarama sınavı yapılmaktadır. Taramalar rehberlik birimi ve branş öğretmenleri tarafından analiz edilerek öğrencilerin eksikleri belirlenir ve buna yönelik çalışma programları hazırlanır.',
  faq: [
    {
      q: 'Sınavlara hazırlık desteğiniz nasıl işliyor?',
      a: 'Öğrencilerimize MEB müfredatının yanı sıra sınav teknikleri, zaman yönetimi ve deneme sınavlarıyla yoğun bir hazırlık süreci sunuyoruz.',
    },
    {
      q: 'Proje bazlı öğrenme ne demek?',
      a: 'Öğrenciler farklı disiplinleri birleştirerek gerçek hayattan alınmış problemleri çözmeye çalışır. Böylece bilgiyi kullanma becerisi kazanırlar.',
    },
    {
      q: 'İngilizce düzeyi ne seviyeye ulaşır?',
      a: 'Ortaokul mezunlarımız, CEFR kriterlerine göre B1-B2 seviyesinde İngilizce yeterliliğe ulaşır.',
    },
    {
      q: 'Sosyal sorumluluk projelerine nasıl katılım sağlanıyor?',
      a: 'Öğrenciler gönüllülük esaslı projelere aktif katılır; toplum hizmeti, çevre çalışmaları ve sosyal kampanyalarda yer alırlar.',
    },
  ],
}

export const OKUL_BILINGUAL = {
  title: 'Çift Dilli Eğitim Programı',
  scope: 'Ana sınıfı, 1 ve 5. sınıflar',
  lede: '2024-2025 eğitim-öğretim yılı itibarıyla, Avrupa Dilleri Ortak Çerçeve Programı ve 2023 Millî Eğitim Vizyonu’nu temel alarak yabancı dil müfredatımızı yeniledik.',
  body: [
    '“Communication English” (CE) modeliyle iletişim odaklı bir öğretim tasarımı sunuyor, hedef öğrenme çıktılarını önceden belirleyerek süreci bu çıktılara ulaşacak şekilde planlıyoruz.',
    '“Bilingual Education Program” (Çift Dilli Eğitim Programı) kapsamında ana sınıfı, 1 ve 5. sınıf öğrencilerimiz Türkçe ve İngilizce dillerini aynı anda, doğal ve tematik bir ortamda edinir. Ana dili Türkçe ve İngilizce olan öğretmenler eşliğinde yürütülen tam gün programda öğrenciler, dili gerçek yaşam bağlamlarında kullanarak kalıcı bir öğrenme deneyimi yaşar.',
  ],
  model: [
    { k: 'İletişim odaklı model', v: 'Öğrenme çıktıları önceden belirlenir ve bu çıktılara ulaşmak için eğitim süreci planlanır.' },
    { k: 'Eş zamanlı eğitim yapısı', v: 'Çift dilli derslerimiz, ana dili Türkçe olan öğretmenlerimizle aynı anda ders işlenebilecek şekilde kurgulanmıştır.' },
    { k: 'Duyusal öğrenme', v: 'Bu eğitim modeli, kalıplaşmış öğrenme metotları yerine duyusal öğrenmeyi merkeze alır.' },
    { k: 'İki dilde aktif öğrenme', v: 'Hedef ve kazanımlar odak alınarak iki dil aktif biçimde aktarılır ve aktif öğrenme sağlanır.' },
  ],
  program: [
    {
      num: '01',
      title: 'Morning Meeting',
      text: 'Çember Zamanı olarak da ifade edilen bu ders, sabah saatlerinde tüm sınıfın bir araya gelerek güne birlikte başladığı bir zaman dilimidir. Öğrenciler sınıf duvarlarındaki posterler aracılığıyla rutin sohbetler gerçekleştirir; rutinler çocukların kendilerini güvende hissetmelerine, dinleme becerilerini geliştirmelerine ve iş birliği yapmayı öğrenmelerine katkı sağlar.',
    },
    {
      num: '02',
      title: 'English Time',
      text: 'Öğrencilerin tematik eğitim programına paralel olarak çalışmalar yaptıkları süreçtir. Basılı ve dijital kaynaklar, hikâye, drama, oyun, art&craft ve deneyler gibi etkinliklerle öğrenciler dille doğal biçimde temas eder. Disiplinlerarası temalar etrafında ilişkilendirme kurularak bilginin kalıcılığı desteklenir.',
    },
    {
      num: '03',
      title: 'Communication English',
      text: 'İletişim İngilizcesi dersi; öğrencilerin English Time ve Morning Meeting derslerinde doğal akış içinde öğrendiği kelimeleri uygulama, cümle kurma ve doğru telaffuz etme becerilerini geliştirmeyi hedefler. Öğretmenler sesli, görüntülü ve yazılı materyaller kullanarak öğrenme deneyimini pekiştirir.',
    },
  ],
  methods: [
    'Yaratıcı drama ve hikâyeler',
    'Görseller, karakterler ve şablonlar',
    'Oyunlar',
    'Doğa ve ekoloji atölyesi',
    'Dijital dokümanlar',
    'Doğa dersleri',
  ],
  bilingualProgram: [
    { k: 'Aktivite temelli destek', v: 'Türkçe eğitim, İngilizce konuşan uzman öğretmen eşliğinde aktiviteler ve etkinliklerle desteklenmektedir.' },
    { k: 'Tematik öğrenme', v: 'Çift dilli eğitim programı, tematik öğrenme modeliyle desteklenerek daha kalıcı ve doğal bir öğrenme süreci sunar.' },
    { k: 'Hedef dile maruz kalma', v: 'İngilizce öğretmenlerimizin günün büyük bölümünde öğrencilerle iletişim içinde olması, hedef dile daha fazla maruz kalmayı sağlar.' },
    { k: 'Dil geçiş yetkinliği', v: 'Öğrencilerimizin bir dilden diğerine geçiş yapabilen bireyler olarak yetişmeleri hedeflenmektedir.' },
  ],
}

export const OKUL_CAMPUS = {
  lede: 'Öğrencilerimizin öğrenimini ve gelişimini destekleyen kapsamlı fiziksel olanaklar ve hizmetler sunuyoruz.',
  items: [
    {
      num: '01',
      title: 'Fiziki yapı',
      text: 'Ana bina içinde Beden Eğitimi Salonu, Çok Amaçlı Salon (Konferans), Bilişim Teknolojileri, Görsel Sanatlar, Yoga, Müzik, Dans, Keşif ve Bilim, Çocuk Edebiyatı ile Felsefe atölyeleri, kütüphane, yemekhane ve revir yer alır. Kampüs içinde bulunan stadyum, kapalı spor salonu ve yüzme havuzu gibi alanları öğrencilerimiz yıl içinde ziyaret edip etkinlikler gerçekleştirir.',
    },
    {
      num: '02',
      title: 'Ebeveyn atölyeleri',
      text: 'Anaokulu, ilkokul ve ortaokul öğrencilerimizin velilerine yönelik olarak Aralık, Mart ve Mayıs aylarında alanında uzman katılımcılar ve kapsayıcı konularla eğitim seminerleri düzenlenir. Geçmiş dönemlerde işlenen konular arasında Ebeveyn-Çocuk İlişkisinde Denge, Öfke Yönetimi ve Bağ Kurma yer almıştır.',
    },
    {
      num: '03',
      title: 'Yemek hizmetleri',
      text: 'Anaokulumuzda sabah kahvaltısı, öğle yemeği ve ikindi kahvaltısı olmak üzere iki ara öğün ve bir ana öğün servisi vardır. İlkokul ve ortaokul kademelerimizde ise öğle yemeği sunulur. Yemeklerimiz uzman diyetisyenler tarafından hazırlanan aylık menülerle desteklenir ve velilerle paylaşılır. Yemek hizmetleri okulumuz tarafından karşılanmaktadır.',
    },
    {
      num: '04',
      title: 'Sağlık hizmetleri',
      text: 'Öğrencilerimizin sağlık durumlarının tespiti ve geliştirilmesi, çevre sağlığı, okul ortamında sağlığı riske atabilecek tehlikelere karşı önlem alınması, tedavi, acil müdahale, sevk ve yönlendirme ile periyodik sağlık taramaları hizmetleri sunulur. Okulumuzda hemşiremizin görev yaptığı bir revir bulunur; hemşiremiz gün içinde öğrencilerin sağlık durumlarını takip eder ve gerekli durumlarda velilerle iletişime geçer.',
    },
    {
      num: '05',
      title: 'Ulaşım hizmetleri',
      text: 'Okulumuz taşeron servis firmaları ile anlaşmalıdır. Eğitim yılı başlamadan önce servis firması yetkilileri velilerden gelen talep doğrultusunda güzergâh belirler. Servislerde deneyimli servis görevlileri ve şoförler hizmet verir. Servisler okulumuz servis denetim birimi tarafından düzenli olarak denetlenir.',
    },
  ],
  registration: [
    { k: 'Eğitim ücreti kapsamı', v: 'Okul ücreti yalnızca eğitim ücretini kapsamaktadır.' },
    { k: 'Dahil olmayan hizmetler', v: 'Servis ve yemek ücretleri kayıt ücretine dahil değildir.' },
    { k: 'Peşin kayıt avantajı', v: 'Peşin kayıtlarda belirli oranlarda indirim uygulanmaktadır.' },
  ],
}

export const OKUL_FACILITY = {
  lede: 'Tarabya Yıldız, öğrencilerimizin öğrenme deneyimlerini en üst seviyede desteklemek amacıyla modern, güvenli ve işlevsel bir kampüs ortamı sunar.',
  body: [
    'Mimari tasarımımız; doğal ışık alan ferah derslikler, ergonomik mobilyalar ve teknolojik altyapı ile donatılmış alanlardan oluşmaktadır. Her detay, öğrencilerimizin konforunu ve motivasyonunu artırmaya yöneliktir.',
    'Tarabya Yıldız’ın fiziki yapısı; öğrencilerimizin her anlamda gelişimini destekleyen, sağlıklı, güvenli ve konforlu bir öğrenme ortamı sunmak üzerine inşa edilmiştir. Bu sayede her öğrencimiz kendini değerli, güvende ve öğrenmeye hazır hisseder.',
  ],
  spaces: [
    {
      title: 'Derslikler ve laboratuvarlar',
      text: 'Geniş, aydınlık ve modern sınıflarımız akıllı tahta, projeksiyon ve dijital öğrenme materyalleriyle donatılmıştır. Fen, bilişim ve dil laboratuvarlarımız; öğrencilerimizin araştırma, deney ve proje çalışmalarını keyifle gerçekleştirebilecekleri ortamlardır.',
      image: '/img/stock/derslik.jpg',
    },
    {
      title: 'Kütüphane ve etüt alanları',
      text: 'Zengin kaynaklara sahip kütüphanemiz, araştırma ve okuma alışkanlığı kazandırma konusunda önemli bir merkezdir. Sessiz çalışma alanları, öğrencilerimize ödev ve proje hazırlığı sırasında konsantre bir atmosfer sunar.',
      image: '/img/stock/etut.jpg',
    },
    {
      title: 'Spor alanları',
      text: 'Kapalı spor salonumuz beden eğitimi dersleri ve kulüp çalışmalarına ev sahipliği yaparken, açık alandaki halı sahamız futbol gibi takım sporlarına imkân tanır. Hijyen ve güvenlik standartlarına uygun tasarlanan yarı olimpik yüzme havuzumuz, öğrencilerimizin yüzme becerilerini geliştirmelerine olanak verir.',
      image: '/img/stock/yuzme.jpg',
    },
    {
      title: 'Sanat ve müzik atölyeleri',
      text: 'Resim, heykel, seramik, müzik ve drama alanlarında donanımlı atölyelerimiz, öğrencilerimizin yaratıcılıklarını ve sanatsal becerilerini geliştirmelerini sağlar.',
      image: '/img/stock/sanat-atolye.jpg',
    },
    {
      title: 'Bahçe ve dinlenme alanları',
      text: 'Doğal peyzajı özenle düzenlenmiş bahçelerimiz; öğrencilerimizin teneffüslerde rahatlamalarına, sosyal etkileşim kurmalarına ve açık havada etkinlik yapmalarına imkân tanır.',
      image: '/img/okul-bina.jpg',
    },
  ],
  inBuilding: [
    'Beden Eğitimi Salonu',
    'Çok Amaçlı Salon (Konferans)',
    'Bilişim Teknolojileri Alanı',
    'Görsel Sanatlar Atölyesi',
    'Yoga Alanı',
    'Müzik Atölyesi',
    'Dans Alanı',
    'Keşif ve Bilim Atölyesi',
    'Çocuk Edebiyatı ve Felsefe Atölyeleri',
    'Kütüphane',
    'Yemekhane',
    'Revir',
  ],
  inCampus: ['Geniş Halı Saha', 'Kapalı Spor Salonu', 'Yarı Olimpik Yüzme Havuzu', 'Stadyum'],
}

export const OKUL_RULES = {
  period: '2025-2026 Eğitim-Öğretim Dönemi',
  intro: [
    'Tarabya Yıldız Koleji olarak öğrencilerimizi yalnızca akademik başarıya değil; sosyal, duygusal ve kültürel gelişimi güçlü bir öğrenme yolculuğuna hazırlıyoruz.',
    'Her öğrencinin kendine özgü olduğunu kabul ediyor; öğrencilerimize ilgi alanları, öğrenme stilleri ve bireysel potansiyelleri doğrultusunda yaklaşmayı temel ilke olarak benimsiyoruz.',
  ],
  profile: [
    { k: 'Araştırma ve üretme becerisi', v: 'Öğrenci; öğrenir, sorgular ve yeni ürünler oluşturur.' },
    { k: 'Çift dilli iletişim yetkinliği', v: 'Türkçe ve İngilizceyi etkin şekilde kullanabilir.' },
    { k: 'Kendi öğrenme stilini tanıma', v: 'Nasıl öğrendiğini bilir ve öğrenme yöntemlerini geliştirir.' },
    { k: 'Empati ve duyarlılık', v: 'Çevresine, topluma ve doğaya karşı sorumluluk hisseder.' },
    { k: 'Küresel vatandaşlık', v: 'Ulusal kimliğini korurken evrensel değerlere açıktır.' },
    { k: 'Dijital okuryazarlık', v: 'Teknolojiyi güvenli, bilinçli ve üretken şekilde kullanır.' },
  ],
  schedule: [
    ['1. Ders', '08.50 – 09.30'],
    ['2. Ders / Uzun Teneffüs', '09.50 – 10.30'],
    ['3. Ders', '10.40 – 11.20'],
    ['4. Ders', '11.30 – 12.10'],
    ['Öğle Arası / İlkokul 5. Ders', '12.10 – 12.50'],
    ['Öğle Arası / Ortaokul 5. Ders', '12.50 – 13.30'],
    ['6. Ders', '13.40 – 14.20'],
    ['7. Ders', '14.30 – 15.10'],
    ['8. Ders', '15.20 – 16.00'],
  ],
  scheduleFacts: [
    { value: '08.45', label: 'Pazartesi Tören Saati' },
    { value: '20 dk', label: '1. Ders Teneffüsü' },
    { value: '40 dk', label: 'Öğle Yemeği Arası' },
  ],
  personalized: {
    title: 'Kişiselleştirilmiş öğretim',
    text: 'Kişiselleştirilmiş öğretim, her çocuğun kendi hızına, ilgi alanına ve öğrenme şekline uygun yollarla öğrenmesini sağlamaktır. Her öğrencinin öğrenme şekli farklıdır; bu nedenle eğitim sürecinde öğrencinin bireysel özellikleri dikkate alınır.',
    inventory:
      'Bazı çocuklar resimlerle öğrenir, bazıları dinleyerek, bazıları da hareket ederek daha iyi kavrar. Öğretmenler, öğrencilerin bu farklılıklarını göz önünde bulundurarak her birine en uygun öğrenme yolunu sunar. Böylece öğrenci kendini özel hisseder, öğrenmekten keyif alır ve özgüveni gelişir.',
    homework: [
      { k: 'Kalıcı hafızaya geçiş', v: 'Öğrenilen bilginin kalıcı hale gelmesi desteklenir.' },
      { k: 'Yeni bilginin transferi', v: 'Öğrenci öğrendiği bilgiyi farklı alanlarda kullanmayı öğrenir.' },
      { k: 'Öğrenme hedefinin ölçülmesi', v: 'Öğrencinin kazanımı ne ölçüde edindiği takip edilir.' },
      { k: 'Öz değerlendirme', v: 'Öğrenci kendi öğrenme sürecini değerlendirme becerisi kazanır.' },
    ],
  },
  rules: [
    {
      title: 'İletişim',
      text: 'Velilerimiz sınıf öğretmeni ve ilgili birimlerle WhatsApp üzerinden iletişim kurabilir. Ödev, proje ve etkinlik takibi K12Net üzerinden yapılır.',
    },
    {
      title: 'Derse geç kalma',
      text: 'Okulumuzda ders 08.50’de başlar. Geç kalma yalnızca birinci ders saati için 10 dakika ile sınırlıdır. Bu sürenin dışındaki geç gelmeler devamsızlıktan sayılır.',
    },
    {
      title: 'Okula devamsızlık',
      text: 'Okula devam esastır. Öğrencinin okula gelememesi durumunda velisi saat 09.30’a kadar e-posta veya telefonla müdür yardımcısını bilgilendirir. Devamsızlık süresi özürsüz 10 günü, toplamda 30 günü aşamaz.',
    },
    {
      title: 'Okuldan erken ayrılma',
      text: 'Acil sağlık durumları dışında öğrencilerin okuldan ayrılmasına izin verilmez. Özel durumlarda velinin yazılı talebi ve müdür yardımcısından izin alınması gerekir.',
    },
    {
      title: 'Ödevler',
      text: 'Ödev öğrencinin kendi sorumluluğundadır. İşlenen konuların pekiştirilmesi hedeflenir; öğrencinin derse ön bilgiyle katılması desteklenir. Ödev kontrolü günlük olarak yapılır ve öğrencilerin hatalarını kendilerinin düzeltmesi esastır.',
    },
    {
      title: 'Kılık kıyafet',
      text: 'Öğrenciler okul tarafından sunulan kıyafetleri giyer. Törenlerde, resmi etkinliklerde ve okulun temsil edildiği tüm faaliyetlerde okul forması kullanılır.',
    },
    {
      title: 'Teknolojik cihaz kullanımı',
      text: 'Öğrencilerin teknolojik cihazlarını okula getirmelerine izin verilir. Ancak bu cihazlar okul saatleri içinde kapalı olarak dolaplarda tutulur. İzinsiz kullanım durumunda okul kuralları uygulanır.',
    },
    {
      title: 'Davranış ve disiplin işleyişi',
      text: 'Kuralların ihlali durumunda öğrenci merkezli bir süreç yürütülür. Önce kural hatırlatılır, öğrencinin görüşü dinlenir, çözüm ve yaptırım birlikte belirlenir.',
    },
    {
      title: 'Veli talep ve görüşleri',
      text: 'Velilerin görüş ve talepleri öncelikle sınıf öğretmenine, rehberlik öğretmenine veya okul yönetimine iletilir. Süreç dinleme, değerlendirme, ortak çözüm ve bilgilendirme adımlarıyla yürütülür.',
    },
    {
      title: 'Kampüs ziyaretleri / güvenlik',
      text: 'Veliler dersliklere ve katlara izinsiz giremez. Öğretmen görüşmeleri için önceden randevu alınır. Öğrencinin erken alınması gerekiyorsa ilgili sınıf öğretmeni veya müdür yardımcısı bilgilendirilir.',
    },
  ],
  exams: [
    'Hazırbulunuşluk',
    'İzlemeler',
    'Kazanım Modülü Değerlendirmeleri',
    'Taramalar',
    'Raporlar',
    'Denemeler',
  ],
  studyHall:
    'Öğrencilerimizin izleme ve sınav sonuçları analiz edilir. Öğretmenin önerisiyle okul saatlerinde veya gerekli durumlarda online etüt ve çalışma planları yapılır. Bilgilendirmeler K12Net üzerinden velilerle paylaşılır.',
}

export const OKUL_ATATURK = {
  lede: 'Başöğretmenimiz Mustafa Kemal Atatürk’e saygıyla.',
  intro: [
    'Tarabya Yıldız Koleji olarak, Türkiye Cumhuriyeti’nin kurucusu Gazi Mustafa Kemal Atatürk’ün ilke ve devrimlerini eğitim anlayışımızın merkezine yerleştiriyoruz.',
    '“Hayatta en hakiki mürşit ilimdir” sözü, bizler için yalnızca bir rehber değil, aynı zamanda bir sorumluluktur. Bu sorumlulukla; aklın ve bilimin ışığında düşünen, sorgulayan, evrensel değerlere sahip bireyler yetiştiriyoruz. Atatürk’ün çağdaş ve laik eğitim vizyonu, her öğrencimize ilham vermeye devam ediyor.',
  ],
  sections: [
    {
      num: '01',
      title: 'Atatürk’ün eğitim anlayışı',
      text: 'Mustafa Kemal Atatürk, eğitimi bir milletin en güçlü kalkınma aracı olarak görmüştür. Ona göre eğitim; bireyin sadece bilgiyle değil, değerlerle de donanması anlamına gelir. Eğitim, Atatürk için bir aydınlanma süreciydi. Bu nedenle öğretmenleri “yeni neslin mimarları” olarak tanımlar; okulu ise bir milletin geleceğini inşa eden en önemli kurum olarak kabul ederdi.',
    },
    {
      num: '02',
      title: 'Cumhuriyet ve çağdaş eğitim',
      text: 'Cumhuriyet, halkın egemenliğine dayanan bir yönetim biçimi olduğu kadar, çağdaş ve laik bir eğitim sisteminin de teminatıdır. Atatürk, eğitimin dinsel dogmalardan arındırılmış, akla ve bilime dayalı bir çerçevede yürütülmesini savunmuştur. Tarabya Yıldız Koleji olarak bu anlayışla; evrensel normlara uygun, eleştirel düşünceyi teşvik eden, özgür bireyler yetiştirmeyi hedefliyoruz.',
    },
    {
      num: '03',
      title: 'Başöğretmen Atatürk',
      text: '24 Kasım 1928’de “Millet Mektepleri Başöğretmeni” unvanını alan Mustafa Kemal Atatürk, tüm eğitimciler için bir rol modeldir. Onun öğretmenlik rolü sadece okuma-yazma öğretmekle sınırlı değildi; genç bir cumhuriyeti kültürel, bilimsel ve ahlaki temeller üzerine inşa etmekti. Bu nedenle her 24 Kasım’da öğretmenler gününü kutlarken, aynı zamanda Atatürk’ün eğitimci kimliğine de saygı duruşunda bulunuyoruz.',
    },
    {
      num: '04',
      title: 'Gelecek nesillere mesajı',
      text: '“Atatürk gençliği” kavramı, yalnızca bir dönemin değil; çağlar ötesine seslenen bir vizyonun ifadesidir. “Ey yükselen yeni nesil! Gelecek sizindir. Cumhuriyeti biz kurduk, onu yükseltecek ve yaşatacak sizsiniz.” Bu sözler, öğrencilerimize yalnızca bir sorumluluk değil, aynı zamanda büyük bir güvenin de emanetidir.',
    },
  ],
  quotes: [
    'Beni görmek demek mutlaka yüzümü görmek değildir. Benim fikirlerimi, benim duygularımı anlıyorsanız ve hissediyorsanız bu yeterlidir.',
    'Türk milletinin karakterine ve adetlerine en uygun olan idare, Cumhuriyet idaresidir.',
    'En büyük savaş, cahilliğe karşı yapılan savaştır.',
  ],
  closing:
    'Tarabya Yıldız Koleji olarak her adımımızda bu sözleri ilham kabul ediyoruz. Fikri hür, vicdanı hür, irfanı hür nesiller için çalışmaya devam ediyoruz.',
}

export const OKUL_FAQ = [
  {
    q: 'Okul kültürü ve öğrenci gelişimine yaklaşımınız nedir?',
    a: 'Tarabya Yıldız’da her öğrencinin biricik olduğuna inanılır. Öğrencilerimize hem kendi haklarını hem de başkalarının haklarını bilmeyi ve bu haklara saygı duymayı öğreten bir eğitim ortamı sunulur. Okul kültürümüz sevgi, saygı ve sorumluluk temelli olup tüm süreçler kurumsal politikalar çerçevesinde yürütülür. Veliler eğitim sürecinin önemli paydaşlarıdır ve katılımcı bir anlayışla sürece dâhil edilirler; ancak okul yönetimi profesyonel eğitim politikaları doğrultusunda yürütülür. Okulumuzda akran zorbalığına ve veli zorbalığına kesinlikle müsamaha gösterilmez.',
  },
  {
    q: 'Kişiselleştirilmiş eğitim yaklaşımınız nedir?',
    a: 'Her öğrencinin öğrenme süreci bireysel farklılıkları dikkate alınarak planlanır. Kişiselleştirilmiş eğitim modeli; öğrencinin güçlü yönlerini geliştirmeyi, öğrenme motivasyonunu artırmayı ve akademik özgüvenini desteklemeyi amaçlar. Bu yaklaşım, öğrencinin kendi öğrenme sürecinde aktif rol almasını sağlar.',
  },
  {
    q: 'Yabancı dil eğitiminde hangi model uygulanmaktadır?',
    a: 'Anaokulu ve ilkokul kademelerinde iletişim odaklı çift dilli bir eğitim modeli uygulanır. Communication English (CE) yaklaşımıyla öğrenciler dili doğal bir iletişim aracı olarak kullanmayı öğrenir. Amaç, dil bilgisini ezberletmek yerine aktif kullanım ve anlamlı iletişim becerileri kazandırmaktır.',
  },
  {
    q: 'Akademik başarı nasıl takip ve destek ediliyor?',
    a: 'Akademik gelişim, sistematik ölçme-değerlendirme araçları ve veri temelli analizlerle düzenli olarak takip edilir. Uzman rehberlik birimimiz tarafından her öğrenci için bireysel gelişim profili oluşturulur ve bu doğrultuda kişiselleştirilmiş akademik destek planları hazırlanır. Akademik tarama sınavları ve 8. sınıfa yönelik yoğunlaştırılmış hazırlık programları sayesinde öğrencilerin ilerlemesi yakından izlenir.',
  },
  {
    q: 'LGS hazırlık sürecinde yaklaşımınız nedir?',
    a: 'Tarabya Yıldız Koleji, sınav hazırlığı alanında köklü bir uzmanlığa sahip bir eğitim grubunun bünyesinde yer alır. Aynı yapı içerisinde İstanbul’da uzun yıllardır marka değeri oluşturmuş Zekeriyaköy Nazmi Arıkan Fen Bilimleri dahil olmak üzere toplam 15 eğitim kurumu bulunmaktadır. Yönetim kurulumuz tamamen öğretmen kökenli eğitimcilerden oluşur ve temel uzmanlık alanımız sınav hazırlığıdır. Öğrencilerimiz 5. sınıftan itibaren planlı ve kademeli bir LGS hazırlık programına alınır; böylece dışarıdan ek bir destek ihtiyacı duymadan okul bünyesinde bütüncül bir hazırlık süreci yürütürler.',
  },
  {
    q: 'Öğretmen kadrosu nasıl seçilmektedir?',
    a: 'Öğretmenlerimiz akademik yeterlilik, pedagojik donanım ve iletişim becerileri temel alınarak çok aşamalı mülakat süreçlerinden geçer. Bu titiz süreç, eğitim kalitemizin sürdürülebilirliğinin temel unsurlarından biridir.',
  },
  {
    q: 'Okul-veli iletişimi nasıl yürütülür?',
    a: 'Velilerle şeffaf ve sürekli iletişim esastır. Düzenli geri bildirim toplantıları, dijital iletişim platformları ve rehberlik görüşmeleri aracılığıyla aileler öğrencinin gelişim sürecine katılımcı bir şekilde dâhil edilir. Okul ve aile iş birliği, öğrencinin bütüncül gelişimini destekleyecek profesyonel bir çerçevede yürütülür.',
  },
  {
    q: 'Velilere yönelik destek programları bulunuyor mu?',
    a: '“Ebeveyn Atölyeleri” kapsamında uzman katılımcılar eşliğinde ebeveyn-çocuk iletişimi, gelişim psikolojisi ve eğitim süreçlerine yönelik seminerler düzenlenir. Amaç, okul ve aile iş birliğini güçlendirmek ve velileri eğitim sürecinin bilinçli bir parçası hâline getirmektir.',
  },
  {
    q: 'Mezunlarınızın hedefi yalnızca LGS ve yurt içi eğitim midir?',
    a: 'Hayır. Öğrencilerimizi çok yönlü düşünebilen ve küresel bakış açısına sahip bireyler olarak yetiştiriyoruz. Yurt dışı eğitim hedefi olan öğrencilerimiz erken yaşlardan itibaren doğru akademik rehberlik alır; her öğrenci için uzun vadeli bir eğitim yol haritası oluşturulur ve gelişim lise ile üniversite sürecine kadar bütüncül biçimde takip edilir.',
  },
  {
    q: 'Kayıt ücretine neler dahildir?',
    a: 'Okul ücreti yalnızca eğitim ücretini kapsar. Servis ve yemek ücretleri kayıt ücretine dahil değildir. Peşin kayıtlarda belirli oranlarda indirim uygulanmaktadır.',
  },
]

export const OKUL_SCHOLARSHIP = {
  lede: 'Ara sınıf akademik başarı bursu ve bursluluk sınavı başvuruları için ön kayıt formunu doldurabilir, aileler için hazırlanan bilgilendirme sürecine katılabilirsiniz.',
  steps: [
    {
      num: '01',
      title: 'Ön başvuru',
      text: 'Formu doldurarak öğrenci ve veli bilgilerinizi bize iletin. Başvurunuz kayıt birimimize düşer.',
    },
    {
      num: '02',
      title: 'Bilgilendirme görüşmesi',
      text: 'Kayıt birimimiz sizinle iletişime geçer; kademe, sınav takvimi ve burs oranları hakkında detaylı bilgi verilir.',
    },
    {
      num: '03',
      title: 'Bursluluk sınavı',
      text: 'Öğrenci, kademesine uygun bursluluk sınavına alınır. Sınav sonucu ve akademik değerlendirme birlikte ele alınır.',
    },
    {
      num: '04',
      title: 'Kayıt',
      text: 'Burs oranı belirlenen öğrencinin kaydı tamamlanır. Peşin kayıtlarda ayrıca indirim uygulanır.',
    },
  ],
  notes: [
    'Okul ücreti yalnızca eğitim ücretini kapsar.',
    'Servis ve yemek ücretleri kayıt ücretine dahil değildir.',
    'Peşin kayıtlarda belirli oranlarda indirim uygulanmaktadır.',
    'Kayıt ve burs süreciyle ilgili tüm sorularınız için okul yönetimimize ulaşabilirsiniz.',
  ],
  levels: ['Okul Öncesi', '1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf', '5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf'],
}

export const OKUL_CONTACT_INTRO = {
  title: ['Gelecek, dili anlayan değil;', 'diller arasında düşünebilen bireylerin olacak.'],
  body: [
    'Tarabya Yıldız Koleji olarak bu vizyonla yola çıktık. Öğrencilerimizin akademik başarılarının yanı sıra; düşünme becerileri, sosyal farkındalıkları ve çok yönlü gelişimleri bizim için önceliklidir.',
    'Eğitim sistemimizde çift dilli öğrenme bir ayrıcalık değil, bir gerekliliktir. Türkçe ve İngilizceyi birlikte kullanarak öğrenen öğrencilerimiz; global dünyada kendilerini ifade edebilen, farklı kültürleri anlayan ve sınırların ötesini hayal edebilen bireyler olarak yetişir.',
    'Her çocuk bir yıldızdır. Biz, onların parlayacağı ortamı oluştururuz.',
  ],
}

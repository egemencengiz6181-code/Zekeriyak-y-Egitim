import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'

/* Grup */
import Home from './pages/Home.jsx'
import GrupHakkimizda from './pages/GrupHakkimizda.jsx'
import GrupKurumlar from './pages/GrupKurumlar.jsx'
import GrupIletisim from './pages/GrupIletisim.jsx'
import NotFound from './pages/NotFound.jsx'

/* Okul — Tarabya Yıldız Koleji */
import OkulHome from './pages/okul/OkulHome.jsx'
import OkulHakkimizda from './pages/okul/OkulHakkimizda.jsx'
import OkulAkademik from './pages/okul/OkulAkademik.jsx'
import OkulOkulOncesi from './pages/okul/OkulOkulOncesi.jsx'
import OkulIlkokul from './pages/okul/OkulIlkokul.jsx'
import OkulOrtaokul from './pages/okul/OkulOrtaokul.jsx'
import OkulCiftDilli from './pages/okul/OkulCiftDilli.jsx'
import OkulKampus from './pages/okul/OkulKampus.jsx'
import OkulFizikiYapi from './pages/okul/OkulFizikiYapi.jsx'
import OkulKurallar from './pages/okul/OkulKurallar.jsx'
import OkulAtaturk from './pages/okul/OkulAtaturk.jsx'
import OkulSSS from './pages/okul/OkulSSS.jsx'
import OkulKayitBurs from './pages/okul/OkulKayitBurs.jsx'
import OkulIletisim from './pages/okul/OkulIletisim.jsx'

/* Kurs — Zekeriyaköy Nazmi Arıkan Fen Bilimleri */
import KursHome from './pages/kurs/KursHome.jsx'
import KursHakkimizda from './pages/kurs/KursHakkimizda.jsx'
import KursProgramlar from './pages/kurs/KursProgramlar.jsx'
import KursProgramDetay from './pages/kurs/KursProgramDetay.jsx'
import KursRehberlik from './pages/kurs/KursRehberlik.jsx'
import KursBasarilar from './pages/kurs/KursBasarilar.jsx'
import KursIletisim from './pages/kurs/KursIletisim.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Grup */}
        <Route element={<Layout context="grup" />}>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimizda" element={<GrupHakkimizda />} />
          <Route path="/kurumlarimiz" element={<GrupKurumlar />} />
          <Route path="/iletisim" element={<GrupIletisim />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Okul */}
        <Route path="/okul" element={<Layout context="okul" />}>
          <Route index element={<OkulHome />} />
          <Route path="hakkimizda" element={<OkulHakkimizda />} />
          <Route path="akademik" element={<OkulAkademik />} />
          <Route path="okul-oncesi" element={<OkulOkulOncesi />} />
          <Route path="ilkokul" element={<OkulIlkokul />} />
          <Route path="ortaokul" element={<OkulOrtaokul />} />
          <Route path="cift-dilli-egitim" element={<OkulCiftDilli />} />
          <Route path="kampus-olanaklari" element={<OkulKampus />} />
          <Route path="fiziki-yapi" element={<OkulFizikiYapi />} />
          <Route path="okul-kurallari" element={<OkulKurallar />} />
          <Route path="ataturk-kosesi" element={<OkulAtaturk />} />
          <Route path="sss" element={<OkulSSS />} />
          <Route path="kayit-burs" element={<OkulKayitBurs />} />
          <Route path="iletisim" element={<OkulIletisim />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Kurs */}
        <Route path="/kurs" element={<Layout context="kurs" />}>
          <Route index element={<KursHome />} />
          <Route path="hakkimizda" element={<KursHakkimizda />} />
          <Route path="programlar" element={<KursProgramlar />} />
          <Route path="programlar/:slug" element={<KursProgramDetay />} />
          <Route path="rehberlik" element={<KursRehberlik />} />
          <Route path="basarilarimiz" element={<KursBasarilar />} />
          <Route path="iletisim" element={<KursIletisim />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

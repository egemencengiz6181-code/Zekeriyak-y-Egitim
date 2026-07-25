import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { OKUL, KURS } from '../data/site.js'

const TITLES = {
  grup: 'Zekeriyaköy Eğitim Kurumları',
  okul: 'Tarabya Yıldız Koleji',
  kurs: 'Zekeriyaköy Nazmi Arıkan Fen Bilimleri',
}

/** Sayfa değişiminde başa sar. */
function useScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}

export default function Layout({ context = 'grup' }) {
  useScrollTop()
  const { pathname } = useLocation()
  const inst = context === 'okul' ? OKUL : context === 'kurs' ? KURS : null

  useEffect(() => {
    document.title = TITLES[context]
    document.documentElement.dataset.context = context
  }, [context, pathname])

  return (
    <div className={`site theme-${context}`}>
      <div className="grain" aria-hidden="true" />
      <Header context={context} inst={inst} />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer context={context} inst={inst} />
    </div>
  )
}

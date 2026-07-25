import { Btn } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <div className="shell notfound">
      <p className="notfound__code">404</p>
      <h1 style={{ fontSize: 'var(--step-3)' }}>Aradığınız sayfayı bulamadık.</h1>
      <p className="lede" style={{ marginInline: 'auto' }}>
        Bağlantı değişmiş ya da sayfa kaldırılmış olabilir.
      </p>
      <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Btn to="/" variant="solid">
          Ana Sayfa
        </Btn>
        <Btn to="/okul" variant="ghost">
          Okul
        </Btn>
        <Btn to="/kurs" variant="ghost">
          Kurs
        </Btn>
      </div>
    </div>
  )
}

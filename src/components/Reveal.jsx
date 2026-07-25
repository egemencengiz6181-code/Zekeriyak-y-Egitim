import { useEffect, useRef, useState } from 'react'

/**
 * Görünür alana girdiğinde içeriği yumuşakça açığa çıkarır.
 *
 * Üç güvenlik ağı vardır; içerik hiçbir koşulda görünmez kalmaz:
 *  1. Bağlanır bağlanmaz görüş alanına yakınsa doğrudan açılır.
 *  2. IntersectionObserver ile kaydırmada açılır (tek seferlik).
 *  3. Gözlemci hiç tetiklenmezse zamanlayıcı devreye girer.
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // 1) Zaten görünürse beklemeye gerek yok
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 1.25) {
      setShown(true)
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    // 2) Kaydırmada aç
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '160px 0px 160px 0px', threshold: 0 },
    )
    io.observe(el)

    // 3) Emniyet zamanlayıcısı
    const t = setTimeout(() => setShown(true), 2500)

    return () => {
      io.disconnect()
      clearTimeout(t)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`.trim()}
      style={{ '--d': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

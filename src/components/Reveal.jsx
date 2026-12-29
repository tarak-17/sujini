import { useRef, useEffect, useState } from 'react'

// Wraps content and fades it up once when it scrolls into view
// (`visible` = how much of it must be on screen first).
export function Reveal({ children, className = '', style, tag: Tag = 'div', visible = 0.05 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } },
      { threshold: visible }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={style}>
      {children}
    </Tag>
  )
}

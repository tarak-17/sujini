import { useRef, useEffect, useState } from 'react'

// Wraps content and fades/blurs it in when it scrolls into view.
export function Reveal({ children, className = '', style, tag = 'div' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const Tag = tag
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={style}>
      {children}
    </Tag>
  )
}

// Types `text` out one character at a time once `start` becomes true.
export function useTypewriter(text, start, speed = 110) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) return
    let i = 0
    let id
    const step = () => {
      setOut(text.slice(0, i))
      if (i <= text.length) { i++; id = setTimeout(step, speed) }
    }
    step()
    return () => clearTimeout(id)
  }, [start, text, speed])
  return out
}

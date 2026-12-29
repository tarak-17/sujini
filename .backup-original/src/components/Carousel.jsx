import { useRef, useState, useEffect, useCallback } from 'react'

// A native scroll-snap carousel with dots + prev/next buttons.
export function Carousel({ items, renderItem, cardSelector }) {
  const railRef = useRef(null)
  const [active, setActive] = useState(0)

  const current = useCallback(() => {
    const rail = railRef.current
    if (!rail) return 0
    const cards = rail.querySelectorAll(cardSelector)
    const center = rail.scrollLeft + rail.clientWidth / 2
    let best = 0, bd = Infinity
    cards.forEach((c, i) => {
      const cc = c.offsetLeft + c.clientWidth / 2
      const d = Math.abs(cc - center)
      if (d < bd) { bd = d; best = i }
    })
    return best
  }, [cardSelector])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    let raf
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setActive(current()))
    }
    rail.addEventListener('scroll', onScroll, { passive: true })
    return () => { rail.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [current])

  const go = (dir) => {
    const rail = railRef.current
    if (!rail) return
    const cards = rail.querySelectorAll(cardSelector)
    let i = Math.max(0, Math.min(cards.length - 1, current() + dir))
    cards[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  return (
    <>
      <div className="rail" ref={railRef}>{items.map(renderItem)}</div>
      <div className="nav">
        <button className="navbtn" aria-label="Previous" onClick={() => go(-1)}>‹</button>
        <div className="dots">
          {items.map((_, i) => <div key={i} className={'dot' + (i === active ? ' on' : '')} />)}
        </div>
        <button className="navbtn" aria-label="Next" onClick={() => go(1)}>›</button>
      </div>
    </>
  )
}

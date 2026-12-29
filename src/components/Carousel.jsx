import { useRef, useState, useEffect, useCallback } from 'react'

// Swipe on touch, drag with a mouse, or tap the dots.
// The dots disappear when every card already fits on screen.
export function Carousel({ items, renderItem, label, className = '' }) {
  const railRef = useRef(null)
  const [active, setActive] = useState(0)
  const [scrollable, setScrollable] = useState(true)

  // scrollLeft that puts card i in the centre
  const target = (i) => {
    const rail = railRef.current, c = rail.children[i]
    return c.offsetLeft + c.offsetWidth / 2 - rail.clientWidth / 2
  }
  const nearest = useCallback((left) => {
    let best = 0, bd = Infinity
    for (let i = 0; i < railRef.current.children.length; i++) {
      const d = Math.abs(target(i) - left)
      if (d < bd) { bd = d; best = i }
    }
    return best
  }, [])
  const goTo = (i) => {
    const n = Math.max(0, Math.min(items.length - 1, i))
    railRef.current.scrollTo({ left: target(n), behavior: 'smooth' })
  }

  useEffect(() => {
    const rail = railRef.current
    let raf = 0, drag = null, settle = 0

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setActive(nearest(rail.scrollLeft)))
    }
    const measure = () => setScrollable(rail.scrollWidth > rail.clientWidth + 4)
    const ro = new ResizeObserver(measure)
    ro.observe(rail)

    // touch already scrolls natively; this adds the same feel for a mouse
    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      clearTimeout(settle)
      drag = { x: e.clientX, left: rail.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
    }
    const move = (e) => {
      if (!drag) return
      rail.classList.add('dragging')
      const dt = Math.max(1, e.timeStamp - drag.lastT)
      drag.v = 0.7 * ((drag.lastX - e.clientX) / dt) + 0.3 * drag.v
      drag.lastX = e.clientX; drag.lastT = e.timeStamp
      rail.scrollLeft = drag.left + drag.x - e.clientX
    }
    const up = () => {
      if (!drag) return
      const left = rail.scrollLeft + drag.v * 220
      drag = null
      rail.scrollTo({ left: target(nearest(left)), behavior: 'smooth' })
      settle = setTimeout(() => rail.classList.remove('dragging'), 600)
    }

    rail.addEventListener('scroll', onScroll, { passive: true })
    rail.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      ro.disconnect(); cancelAnimationFrame(raf); clearTimeout(settle)
      rail.removeEventListener('scroll', onScroll)
      rail.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [nearest])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1) }
  }

  return (
    <>
      <div className={`rail ${className} ${scrollable ? 'scrollable' : ''}`} ref={railRef}
        role="group" aria-label={label} tabIndex={scrollable ? 0 : -1} onKeyDown={onKey}>
        {items.map(renderItem)}
      </div>
      {scrollable && (
        <div className="nav">
          <div className="dots">
            {items.map((_, i) => <button type="button" key={i} aria-label={`Go to ${i + 1}`} className={'dot' + (i === active ? ' on' : '')} onClick={() => goTo(i)} />)}
          </div>
        </div>
      )}
    </>
  )
}

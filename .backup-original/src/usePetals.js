import { useRef, useEffect, useCallback } from 'react'

// Manages the falling-petal layer imperatively (cheap DOM nodes animated with rAF).
// Returns a ref to attach to the container and a `burst(n)` helper.
export function usePetals() {
  const ref = useRef(null)

  const makePetal = useCallback(() => {
    const box = ref.current
    if (!box) return
    const colors = ['#f3e1dc', '#e9cfc8', '#dcc48c', '#c9d3bd', '#e7d9c3']
    const p = document.createElement('div')
    p.className = 'petal'
    const size = 8 + Math.random() * 10
    p.style.width = size + 'px'
    p.style.height = size * 0.7 + 'px'
    p.style.background = colors[(Math.random() * colors.length) | 0]
    p.style.borderRadius = '60% 60% 60% 10%/70% 70% 40% 40%'
    p.style.left = Math.random() * 100 + '%'
    p.style.opacity = (0.5 + Math.random() * 0.4).toFixed(2)
    const dur = 7 + Math.random() * 7
    const sway = 20 + Math.random() * 40
    const rot = Math.random() * 360
    box.appendChild(p)
    const start = performance.now()
    const vh = window.innerHeight + 60
    const anim = (now) => {
      const t = (now - start) / 1000
      const prog = t / dur
      if (prog >= 1) { p.remove(); return }
      p.style.transform = `translate(${Math.sin(t * 1.4) * sway}px,${prog * vh}px) rotate(${rot + t * 120}deg)`
      requestAnimationFrame(anim)
    }
    requestAnimationFrame(anim)
  }, [])

  const burst = useCallback((n) => {
    for (let i = 0; i < n; i++) setTimeout(makePetal, i * 60)
  }, [makePetal])

  // gentle ongoing fall; paused while the tab is hidden
  useEffect(() => {
    const id = setInterval(() => {
      if (document.hidden) return
      if (ref.current && ref.current.childElementCount < 16) makePetal()
    }, 1400)
    return () => clearInterval(id)
  }, [makePetal])

  return { ref, burst }
}

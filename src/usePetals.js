import { useRef, useEffect, useCallback } from 'react'
import atlasUrl from './assets/petals.webp'

// Falling rose petals and gold dust on one canvas.
// petals.webp holds two 3D petals, each rendered from 64 angles, so they really tumble.
// They have depth (small and far to large, soft and near), drift on gusts of wind,
// lag behind the page as it scrolls, and scatter away from a finger.
// Returns a canvas ref and `burst(n, from)`: with a point the petals fly out of it,
// without one a shower falls from the top.
const CELL = 96, FRAMES = 64
const TINTS = ['#ffffff', '#fff1e2', '#f2b9c0'] // blush, cream, rose

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h })

function tinted(img, colour, scale) {
  const c = canvas(img.width * scale, img.height * scale), g = c.getContext('2d')
  g.drawImage(img, 0, 0, c.width, c.height)
  g.globalCompositeOperation = 'multiply'
  g.fillStyle = colour
  g.fillRect(0, 0, c.width, c.height)
  g.globalCompositeOperation = 'destination-in'
  g.drawImage(img, 0, 0, c.width, c.height)
  return { c, cell: CELL * scale }
}

// average of many slightly shifted copies: a smooth lens blur that works in every browser
function blurred(img, colour) {
  const { c: src } = tinted(img, colour, 0.5), c = canvas(src.width, src.height), g = c.getContext('2d'), n = 40
  g.globalCompositeOperation = 'lighter'
  g.globalAlpha = 1 / n
  for (let i = 0; i < n; i++) {
    const r = 4.2 * Math.sqrt((i + 0.5) / n), a = i * 2.4
    g.drawImage(src, Math.cos(a) * r, Math.sin(a) * r)
  }
  return { c, cell: CELL * 0.5 }
}

function dustSprite() {
  const c = canvas(32, 32), g = c.getContext('2d'), f = g.createRadialGradient(16, 16, 0, 16, 16, 16)
  f.addColorStop(0, 'rgba(255,240,200,1)'); f.addColorStop(0.18, 'rgba(226,178,84,.9)'); f.addColorStop(0.45, 'rgba(226,178,84,.22)'); f.addColorStop(1, 'rgba(226,178,84,0)')
  g.fillStyle = f
  g.fillRect(0, 0, 32, 32)
  return c
}

export function usePetals(active) {
  const ref = useRef(null)
  const add = useRef(() => {})

  useEffect(() => {
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, ctx = cv.getContext('2d')
    const rnd = (a, b) => a + Math.random() * (b - a)
    let W, H, raf = 0, last = performance.now(), petals = [], scrollWas = scrollY, dead = false
    let sharp = [], soft = []
    const dustImg = dustSprite()

    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2)
      W = innerWidth; H = innerHeight
      cv.width = W * r; cv.height = H * r
      ctx.setTransform(r, 0, 0, r, 0, 0)
    }

    // depth 0 = far away, 1 = right in front of the viewer
    const make = (y, loop, depth = Math.pow(Math.random(), 1.6) * 0.72) => {
      const near = depth > 0.9
      return {
        loop, depth, near, y, vx: 0, vy: 0,
        // the big soft ones keep to the edges so they never sit on the text
        x: near ? (Math.random() < 0.5 ? rnd(-20, W * 0.12) : rnd(W * 0.88, W + 20)) : rnd(-20, W + 20),
        size: near ? rnd(74, 104) : 17 + depth * 34,
        fall: 34 + depth * 78 + rnd(-6, 10),
        shape: Math.random() < 0.5 ? 0 : 1, tint: (Math.random() * TINTS.length) | 0,
        frame: rnd(0, FRAMES), spin: rnd(9, 20) * (Math.random() < 0.5 ? -1 : 1),
        rot: rnd(0, 6.3), turn: rnd(-0.5, 0.5), swing: rnd(16, 40), rate: rnd(0.7, 1.4), phase: rnd(0, 6.3),
      }
    }
    const dust = Array.from({ length: innerWidth < 700 ? 7 : 14 }, () => ({ x: Math.random(), y: Math.random(), s: rnd(5, 13), v: rnd(5, 16), p: rnd(0, 6.3), r: rnd(0.8, 2) }))

    const push = (x, y) => {
      for (const p of petals) {
        const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy)
        if (d < 110) { const k = (1 - d / 110) * 340 / (d || 1); p.vx += dx * k; p.vy += dy * k; p.spin *= 1.02 }
      }
    }
    const onTouch = (e) => push(e.touches[0].clientX, e.touches[0].clientY)
    const onMouse = (e) => { if (e.pointerType === 'mouse') push(e.clientX, e.clientY) }

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000), t = now / 1000
      last = now
      const dy = Math.max(-120, Math.min(120, scrollY - scrollWas))
      scrollWas = scrollY
      // slow breeze with an occasional stronger gust
      const wind = 14 * Math.sin(t * 0.35) + 60 * Math.pow(Math.max(0, Math.sin(t * 0.23 + 1)), 6)
      ctx.clearRect(0, 0, W, H)

      for (const d of dust) {
        const y = (((d.y * H - t * d.v - scrollY * 0.12) % H) + H) % H
        ctx.globalAlpha = 0.15 + 0.75 * Math.pow(Math.max(0, Math.sin(t * d.r + d.p)), 2)
        ctx.drawImage(dustImg, d.x * W + Math.sin(t * 0.4 + d.p) * 22 - d.s / 2, y, d.s, d.s)
      }

      const drag = Math.exp(-2.4 * dt)
      petals = petals.filter((p) => {
        p.vx *= drag; p.vy *= drag
        const swing = Math.cos(t * p.rate + p.phase)
        // near ones stay by the edge they started from
        p.x += (p.vx + (p.near ? wind * 0.15 : wind * (0.5 + p.depth)) + swing * p.swing * (p.near ? 0.4 : 1)) * dt
        // a petal falls slower while it glides sideways and faster as it turns over
        p.y += (p.vy + p.fall * (1.15 - 0.45 * Math.abs(swing))) * dt - dy * (0.12 + p.depth * 0.38)
        p.frame += p.spin * (1 + Math.hypot(p.vx, p.vy) / 260) * dt
        p.rot += p.turn * dt
        const m = p.size
        if (p.x < -m) p.x = W + m; else if (p.x > W + m) p.x = -m
        if (p.y > H + m) { if (!p.loop) return false; Object.assign(p, make(-m, true, p.near ? 1 : undefined)) }
        else if (p.y < -m * 2 && p.loop && dy > 0) p.y = H + m
        if (p.y < -m) return true

        const a = p.near ? soft[p.tint] : sharp[p.tint]
        const f = ((Math.floor(p.frame) % FRAMES) + FRAMES) % FRAMES
        ctx.globalAlpha = p.near ? 0.6 : 0.62 + p.depth * 0.5
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot + swing * 0.3)
        ctx.drawImage(a.c, (f % 16) * a.cell, (p.shape * 4 + (f >> 4)) * a.cell, a.cell, a.cell, -m / 2, -m / 2, m, m)
        ctx.restore()
        return true
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    const img = new Image()
    img.src = atlasUrl
    img.decode().catch(() => {}).then(() => {
      if (dead || !img.width) return
      sharp = TINTS.map((c) => tinted(img, c, 1))
      soft = TINTS.map((c) => blurred(img, c))
      const many = W >= 700
      for (let i = 0; i < (many ? 11 : 5); i++) petals.push(make(rnd(-H, H * 0.3), true))
      for (let i = 0; i < (many ? 2 : 1); i++) petals.push(make(rnd(-H, 0), true, 1))
      add.current = (n, from) => {
        for (let i = 0; i < n && petals.length < 80; i++) {
          const p = make(rnd(-H * 0.7, -30), false)
          if (from) Object.assign(p, { x: from.x + rnd(-50, 50), y: from.y, vx: rnd(-460, 460), vy: rnd(-1050, -420) })
          petals.push(p)
        }
      }
      add.current(many ? 12 : 6) // welcome shower as the church fades away
      last = performance.now()
      raf = requestAnimationFrame(frame)
    })

    size()
    addEventListener('resize', size)
    addEventListener('touchstart', onTouch, { passive: true })
    addEventListener('touchmove', onTouch, { passive: true })
    addEventListener('pointermove', onMouse, { passive: true })
    return () => {
      dead = true
      cancelAnimationFrame(raf)
      removeEventListener('resize', size)
      removeEventListener('touchstart', onTouch)
      removeEventListener('touchmove', onTouch)
      removeEventListener('pointermove', onMouse)
      add.current = () => {}
    }
  }, [active])

  const burst = useCallback((n, from) => add.current(n, from), [])
  return { ref, burst }
}

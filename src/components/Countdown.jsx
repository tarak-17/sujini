import { useState, useEffect } from 'react'
import { CONFIG } from '../config'
import { pad } from '../svg'

const read = () => {
  const d = Math.max(0, new Date(CONFIG.weddingDate).getTime() - Date.now())
  return [
    ['Days', Math.floor(d / 864e5)],
    ['Hours', Math.floor((d % 864e5) / 36e5)],
    ['Minutes', Math.floor((d % 36e5) / 6e4)],
    ['Seconds', Math.floor((d % 6e4) / 1e3)],
  ]
}

// Keeps its own state so the one-second tick never re-renders the whole page.
export function Countdown() {
  const [parts, setParts] = useState(read)
  useEffect(() => {
    const id = setInterval(() => setParts(read()), 1000)
    return () => clearInterval(id)
  }, [])
  return parts.map(([label, n]) => (
    <div className="cbox" key={label}><div className="cnum">{pad(n)}</div><div className="clab">{label}</div></div>
  ))
}

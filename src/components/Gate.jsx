import { useEffect, useRef } from 'react'
import { CONFIG } from '../config'
import { finishLoading } from '../loader'
import wall from '../assets/wall.webp'
import doorLeft from '../assets/door-left.webp'
import doorRight from '../assets/door-right.webp'
import aisle from '../assets/aisle.webp'
import cloudA from '../assets/cloud-a.webp'
import cloudB from '../assets/cloud-b.webp'
import seal from '../assets/seal.webp'

// An ivory and gold church gate among the clouds. Tapping the seal parts the clouds, swings the
// doors open onto the church aisle and walks the viewer in. Only transform/opacity are animated.
export function Gate({ opened, onOpen }) {
  const ref = useRef(null)
  useEffect(() => finishLoading([...ref.current.querySelectorAll('img')]), [])

  return (
    <div id="gate" ref={ref} className={opened ? 'open' : ''}>
      <div className="facade">
        <div className="inside"><img src={aisle} alt="" /></div>
        <div className="doorway">
          <div className="door left"><img src={doorLeft} alt="" /></div>
          <div className="door right"><img src={doorRight} alt="" /></div>
        </div>
        <img className="wall side" src={wall} alt="" style={{ left: '-100%' }} />
        <img className="wall side" src={wall} alt="" style={{ left: '100%' }} />
        <img className="wall top" src={wall} alt="" />
        <img className="wall" src={wall} alt="" />
      </div>
      <div className="gate-mist" />
      <img className="cloud c1" src={cloudB} alt="" />
      <img className="cloud c2" src={cloudB} alt="" />
      <img className="cloud c3" src={cloudA} alt="" />
      <img className="cloud c4" src={cloudA} alt="" />

      <div className="gate-title">
        <p>The wedding of</p>
        <h1><span className="ink">{CONFIG.names[0]}</span> <em>&amp;</em> <span className="ink">{CONFIG.names[1]}</span></h1>
      </div>
      <button type="button" className="seal" aria-label="Open the invitation" onClick={onOpen} disabled={opened}>
        <img src={seal} alt="" />
        <span>{CONFIG.names[0][0]}<i>&amp;</i>{CONFIG.names[1][0]}</span>
      </button>
      <p className="gate-cta">Tap the seal to open</p>
    </div>
  )
}

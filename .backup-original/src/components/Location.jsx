import { CONFIG } from '../config'
import { MAP_SVG } from '../svg'
import { Reveal } from './Reveal'

// Illustrated map card with an animated route + pin, directions and copy-address.
export function Location({ showToast }) {
  const copyAddr = () => {
    const txt = `${CONFIG.venueName}, ${CONFIG.venueAddr}`
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast('Address copied ✓'), () => showToast(txt))
    } else {
      showToast(txt)
    }
  }

  return (
    <section>
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">Find your way</Reveal>
        <Reveal tag="h2" className="sec-title">How to Reach</Reveal>
        <Reveal className="map-card">
          <svg viewBox="0 0 360 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: MAP_SVG }} />
        </Reveal>
        <Reveal tag="p" className="addr"><b>{CONFIG.venueName}</b>{CONFIG.venueAddr}</Reveal>
        <Reveal className="map-btns">
          <a className="btn solid" href={CONFIG.mapsLink} target="_blank" rel="noopener">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />
            </svg>
            Get Directions
          </a>
          <button className="btn" onClick={copyAddr}>Copy Address</button>
        </Reveal>
      </div>
    </section>
  )
}

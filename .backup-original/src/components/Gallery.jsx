import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import { Carousel } from './Carousel'

// Swipeable photo gallery.
export function Gallery() {
  return (
    <section>
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">Moments we treasure</Reveal>
        <Reveal tag="h2" className="sec-title">Our Gallery</Reveal>
      </div>
      <Carousel
        items={CONFIG.photos}
        cardSelector=".ph-card"
        renderItem={(ph, i) => (
          <div className="ph-card" key={i}>
            <div className="scene" style={{ background: ph.bg }} />
            <div className="ph-cap">{ph.cap}</div>
          </div>
        )}
      />
    </section>
  )
}

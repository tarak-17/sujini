import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import { Heart } from './Heart'
import { Carousel } from './Carousel'

// Swipeable photo gallery, styled as printed photographs.
export function Gallery() {
  return (
    <section>
      <Reveal className="wrap">
        <p className="eyebrow">Moments we treasure</p>
        <h2 className="sec-title">Our Gallery</h2>
        <Heart />
      </Reveal>
      <Carousel
        label="Photo gallery"
        className="photos"
        items={CONFIG.photos}
        renderItem={(ph) => (
          <figure className="ph-card" key={ph.src}>
            <img src={ph.src} alt={ph.cap || 'Wedding photo'} loading="lazy" decoding="async" draggable="false" />
            {ph.cap && <figcaption>{ph.cap}</figcaption>}
          </figure>
        )}
      />
    </section>
  )
}

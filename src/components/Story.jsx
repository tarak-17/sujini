import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import sprig from '../assets/sprig.webp'

// A vertical timeline of the couple's story.
export function Story() {
  return (
    <section className="story-sec">
      <img className="botanical left" src={sprig} alt="" loading="lazy" />
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">How it began</Reveal>
        <Reveal tag="h2" className="sec-title">Our Story</Reveal>
        <div className="timeline">
          {CONFIG.story.map((s, i) => (
            <Reveal key={i} className="tl-item">
              <div className="tl-dot" />
              <div className="tl-when">{s.when}</div>
              <div className="tl-title">{s.title}</div>
              <div className="tl-text">{s.text}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import { Heart } from './Heart'
import roses from '../assets/roses.webp'

// Final blessing with the couple's names over a bed of roses.
export function Closing() {
  return (
    <section id="closing">
      <Reveal className="wrap">
        <p className="verse">“{CONFIG.verses.close.text}”<span className="ref">{CONFIG.verses.close.ref}</span></p>
        <Heart className="big" />
        <p className="closing-line">We can't wait to celebrate with you</p>
        <div className="closing-names">{CONFIG.names[0]} &amp; {CONFIG.names[1]}</div>
        <p className="fam">{CONFIG.familyLine}</p>
      </Reveal>
      <img className="closing-roses" src={roses} alt="" loading="lazy" decoding="async" />
    </section>
  )
}

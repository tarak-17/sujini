import { Reveal } from './Reveal'
import eucalyptus from '../assets/eucalyptus.webp'

// A centered scripture verse beside a eucalyptus branch.
export function Verse({ text, reference }) {
  return (
    <section className="verse-sec">
      <img className="botanical right" src={eucalyptus} alt="" fetchpriority="low" />
      <div className="wrap center">
        <Reveal>
          <p className="verse">“{text}”<span className="ref">{reference}</span></p>
        </Reveal>
      </div>
    </section>
  )
}

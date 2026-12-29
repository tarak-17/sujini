import { Reveal } from './Reveal'

// A centered scripture verse with a small cross divider.
export function Verse({ text, reference }) {
  return (
    <section>
      <div className="wrap center">
        <Reveal>
          <div className="divider">
            <svg className="emblem" viewBox="0 0 60 60" fill="none">
              <path d="M30 14 V40 M20 24 H40" stroke="#c6a662" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>
          <p className="verse">“{text}”<span className="ref">{reference}</span></p>
        </Reveal>
      </div>
    </section>
  )
}

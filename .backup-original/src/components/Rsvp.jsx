import { Reveal } from './Reveal'

// Controlled RSVP form. On submit it shows a thank-you and bursts petals.
export function Rsvp({ rsvp, setRsvp, sent, setSent, burst }) {
  const submit = (e) => { e.preventDefault(); setSent(true); burst(14) }
  const firstName = rsvp.name ? ', ' + rsvp.name.split(' ')[0] : ''

  return (
    <section>
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">Kindly respond</Reveal>
        <Reveal tag="h2" className="sec-title">Will You Join Us?</Reveal>
        <Reveal className="rsvp-card">
          {!sent ? (
            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="rName">Your Name</label>
                <input id="rName" type="text" placeholder="Full name" required
                  value={rsvp.name} onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })} />
              </div>
              <div className="field">
                <label>Will you attend?</label>
                <div className="seg">
                  <label>
                    <input type="radio" name="attend" checked={rsvp.attend === 'Joyfully accepts'}
                      onChange={() => setRsvp({ ...rsvp, attend: 'Joyfully accepts' })} />
                    <span>Joyfully Accept</span>
                  </label>
                  <label className="no">
                    <input type="radio" name="attend" checked={rsvp.attend === 'Regretfully declines'}
                      onChange={() => setRsvp({ ...rsvp, attend: 'Regretfully declines' })} />
                    <span>Regretfully Decline</span>
                  </label>
                </div>
              </div>
              <div className="field">
                <label htmlFor="rGuests">Number of Guests</label>
                <select id="rGuests" value={rsvp.guests} onChange={(e) => setRsvp({ ...rsvp, guests: e.target.value })}>
                  <option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="rNote">A note for the couple (optional)</label>
                <textarea id="rNote" rows="2" placeholder="Your blessings & wishes…"
                  value={rsvp.note} onChange={(e) => setRsvp({ ...rsvp, note: e.target.value })} />
              </div>
              <button type="submit" className="btn solid" style={{ width: '100%' }}>Send RSVP</button>
            </form>
          ) : (
            <div className="rsvp-done">
              <div className="script">Thank you{firstName}!</div>
              <p className="serif" style={{ fontSize: '17px', color: 'var(--ink-soft)' }}>
                Your response has been noted.<br />We can't wait to celebrate with you.
              </p>
              <p style={{ fontSize: '11px', color: 'var(--ink-soft)', letterSpacing: '.05em' }}>
                Tip: you can also share your reply with the couple on WhatsApp.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

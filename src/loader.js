// Fills the heart on the loading screen (index.html) while the front page downloads, and only
// removes it once every gate picture and the handwriting font are ready to be drawn.
export function finishLoading(images) {
  const el = document.getElementById('loader')
  if (!el || el.classList.contains('hide')) return
  const fonts = ['400 40px "Great Vibes"', 'italic 400 19px "Cormorant Garamond"', '600 31px "Playfair Display"', '500 15px "Montserrat"']
  const jobs = [
    ...images.map((i) => i.decode()),
    ...fonts.map((f) => document.fonts.load(f)),
  ]
  let done = 0
  const all = jobs.map((j) => j.catch(() => {}).then(() => { done++; el.style.setProperty('--p', done / jobs.length) }))
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  // stay at least a moment so it never flickers, and never trap a guest on a very slow line
  Promise.race([Promise.all([...all, wait(900)]).then(() => wait(450)), wait(15000)]).then(() => el.classList.add('hide'))
}

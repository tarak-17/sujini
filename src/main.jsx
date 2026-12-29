import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)

// Hide the loader once the entrance photos are decoded, so the doors never
// open on half-loaded images. Give up waiting after 6 seconds.
requestAnimationFrame(() => {
  const imgs = [...document.querySelectorAll('#gate img')].map((i) => i.decode().catch(() => {}))
  Promise.race([Promise.all(imgs), new Promise((r) => setTimeout(r, 6000))]).then(() => {
    document.getElementById('loader')?.classList.add('hide')
  })
})

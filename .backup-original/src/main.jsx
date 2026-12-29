import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)

// hide the static loader once the app has mounted
setTimeout(() => {
  const l = document.getElementById('loader')
  if (l) l.classList.add('hide')
}, 900)

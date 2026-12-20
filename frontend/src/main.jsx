import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const storeFonts = document.getElementById('store-fonts')
if (storeFonts) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { storeFonts.media = 'all' })
  })
}

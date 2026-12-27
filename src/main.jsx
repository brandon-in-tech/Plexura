import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes.jsx'
import './index.css'

const container = document.getElementById('root')
const html = document.documentElement

// Set by scripts/prerender.mjs when the host answered this address with
// another page's file.
if (html.hasAttribute('data-wrong-page')) {
  container.textContent = ''
  html.removeAttribute('data-wrong-page')
}

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
)

// Built pages already contain their content, so React attaches to it.
// In development the page starts empty and React draws it.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app)
} else {
  ReactDOM.createRoot(container).render(app)
}

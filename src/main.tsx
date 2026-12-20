import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import AppRoutes from './app/routes/AppRoutes'
import { getPage } from './app/routes/routeDefinitions'
import './index.css'

window.history.scrollRestoration = 'manual'

const root = document.getElementById('root')
if (!root) throw new Error('Missing React root')

const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
)
const { path } = getPage(window.location.pathname)

// The shared error document can be served under any unmatched URL.
if (path && root.dataset.prerendered === path) hydrateRoot(root, app)
else createRoot(root).render(app)

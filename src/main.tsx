import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "./style/global.css"
import "./style/reset.css"
import "./style/var.css"
import App from './App.tsx'

import { useAuthStore } from './store/useAuthStore';

useAuthStore.getState().init();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

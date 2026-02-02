import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { AppContextProfider } from './context/AppContext'


createRoot(document.getElementById('root') as HTMLElement).render(
  <BrowserRouter>
    <AppContextProfider>
        <App />
    </AppContextProfider>
  </BrowserRouter>
)

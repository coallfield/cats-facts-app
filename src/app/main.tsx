import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'
import { MeowProvider } from './providers/MeowContext.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <MeowProvider>
            <App />
        </MeowProvider>
    </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LangProvider } from '@/lib/i18n'
import { CvPage } from './CvPage'
import '../index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <CvPage />
    </LangProvider>
  </StrictMode>,
)

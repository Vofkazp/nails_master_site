import "@/shared/i18n";
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from "react-router";
import '@/styles/index.css'
import {AppProviders} from "@/app/providers/AppProviders.tsx";
import {AppRoutes} from "@/app/router";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppProviders>
        <BrowserRouter>
          <AppRoutes/>
        </BrowserRouter>
      </AppProviders>
    </StrictMode>,
)

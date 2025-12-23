import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {AuthProvider} from 'react-oidc-context';
import { oidcConfig } from '@/config/oidc.config'; // <--- Thêm dòng này

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    <AuthProvider {...oidcConfig}>
        <App/>
    </AuthProvider>
    // <StrictMode>
    //   <App />
    // </StrictMode>,
)

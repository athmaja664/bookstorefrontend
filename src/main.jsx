import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import  ContextShare  from './ContextShareAPI/ContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

    <GoogleOAuthProvider clientId="519420113946-bgbt34b6t7o7cga2pqnhi52qds2kavke.apps.googleusercontent.com">
      <ContextShare>
        <App />
      </ContextShare>
       
      </GoogleOAuthProvider>;
   
   </BrowserRouter>
  </StrictMode>,
)

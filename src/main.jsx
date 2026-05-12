import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CarritoProvider } from './pages/ContextCart.jsx'
import { EstadoProvider} from './pages/ContextToken.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <EstadoProvider>
    <CarritoProvider>
      <App />
    </CarritoProvider>
    </EstadoProvider>
    </BrowserRouter>
  </StrictMode>
)

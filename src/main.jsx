import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'  // <-- Ye naya import hai
import { store } from './app/store'     // <-- Ye bhi naya import hai
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Niche dekhein: Humne App ko Provider ke andar wrap kar diya hai */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
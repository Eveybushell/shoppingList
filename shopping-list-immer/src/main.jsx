import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ShoppingListWithImmer from './ShoppingListWithImmer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ShoppingListWithImmer/>
  </StrictMode>,
)

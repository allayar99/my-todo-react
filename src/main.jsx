import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TodoComp from './todo'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <TodoComp/>
  </StrictMode>,
)

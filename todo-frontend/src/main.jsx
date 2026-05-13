import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { TodoProvider } from './context/TodoContext'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <TodoProvider>
        <App />
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            className: 'dark:bg-gray-800 dark:text-white',
          }} 
        />
      </TodoProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
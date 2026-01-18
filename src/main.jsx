import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider  } from '@tanstack/react-query'
import App from './App.jsx'
import './index.css';

//queryClient is created once( not on every render)
const queryClient = new QueryClient({
  defaultOptions:{
    queries: {
      retry: 1, //why: avoid accidental retries on writes
      refetchOnWindowFocus: false // why: avoid surprise reloads
    }
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
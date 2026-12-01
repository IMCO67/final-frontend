import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import './styles.css'

const theme = createTheme({
  palette: { primary: { main: '#fdb913' }, secondary: { main: '#db9c00' }, background: { default: '#fff' } },
  typography: { fontFamily: 'Roboto, Arial, sans-serif' },
  shape: { borderRadius: 8 }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider><DataProvider><App /></DataProvider></AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { CssBaseline } from '@mui/material'
import { ThemeProvider } from '@mui/material'
import FontTheme from './MainPages/theme/FontTheme.jsx'

const root = createRoot(document.getElementById('root'))
root.render(

    <ThemeProvider theme={FontTheme} >
        <CssBaseline />
        <App  />
    </ThemeProvider>

)

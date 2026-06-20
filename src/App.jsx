import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Sections (Single Page)
import Home from './pages/Home';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          bgcolor: 'var(--bg-primary)',
          color: 'var(--text-light)',
          width: '100%',
          overflowX: 'hidden'
        }}
      >
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1, width: '100%', overflowX: 'hidden' }}>
          <Home />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

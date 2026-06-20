import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#D4AF37', // Metallic Gold (accent-primary)
      light: '#F3CD5A', // Light gold (accent-highlight)
      dark: '#9A741B', // Deep gold (accent-deep)
      contrastText: '#000000',
    },
    background: {
      default: '#000000', // Deep True Black (bg-primary)
      paper: '#0C0C0C', // Dark Charcoal (bg-secondary)
    },
    text: {
      primary: '#FFFFFF', // Pure White
      secondary: '#A0A0A7', // Silver typography
      disabled: '#666666', // Charcoal / Muted Grey
    },
  },
  typography: {
    fontFamily: '"Cinzel", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '0.05em',
      color: '#FFFFFF',
      textTransform: 'uppercase',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '0.04em',
      color: '#FFFFFF',
      textTransform: 'uppercase',
    },
    h3: {
      fontWeight: 600,
      letterSpacing: '0.03em',
      color: '#FFFFFF',
    },
    body1: {
      color: '#A0A0A7',
      fontFamily: '"Inter", sans-serif',
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 600,
      letterSpacing: '0.1em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '12px 28px',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #2B2B2B',
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;

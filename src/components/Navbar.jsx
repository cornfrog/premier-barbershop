import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  Container,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const navItems = [
  { label: 'Menu', path: '#services' },
  { label: 'Gallery', path: '#lookbook' },
  { label: 'Contact', path: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ bgcolor: 'var(--bg-primary)', height: '100%', position: 'relative' }}>
      {/* Close Button at top right */}
      <IconButton 
        onClick={handleDrawerToggle}
        sx={{ 
          position: 'absolute', 
          top: 20, 
          right: 20, 
          color: 'var(--text-light)',
          bgcolor: 'rgba(212, 175, 55, 0.1)',
          '&:hover': { bgcolor: 'rgba(212, 175, 55, 0.2)' }
        }}
      >
        <CloseIcon />
      </IconButton>

      <Box sx={{ textAlign: 'center', p: 4, pt: 10 }}>
        <List sx={{ mt: 2 }}>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding sx={{ justifyContent: 'center' }}>
              <Button
                href={item.path}
                onClick={handleDrawerToggle}
                sx={{ 
                  width: '100%', 
                  color: 'var(--text-light)', 
                  py: 2, 
                  fontSize: '1.2rem',
                  '&:hover': { color: 'var(--accent-primary)' } 
                }}
              >
                {item.label}
              </Button>
            </ListItem>
          ))}
          <ListItem disablePadding sx={{ mt: 4 }}>
            <Button 
              variant="contained" 
              fullWidth 
              href="#contact"
              onClick={handleDrawerToggle}
              sx={{ 
                bgcolor: 'var(--accent-primary)', 
                color: '#000000',
                py: 1.5,
                fontWeight: 750,
                '&:hover': { bgcolor: 'var(--accent-highlight)' }
              }}
            >
              Schedule Appointment
            </Button>
          </ListItem>
        </List>
      </Box>
    </Box>
  );

  return (
    <AppBar 
      position="fixed" 
      elevation={0} 
      sx={{ 
        bgcolor: 'rgba(0, 0, 0, 0.9)', 
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-color)',
        height: { xs: 70, md: 90 }, 
        justifyContent: 'center' 
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
             <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { sm: 'none' }, mr: 1 }}
            >
              <MenuIcon />
            </IconButton>
            
            {/* Logo - Visible on ALL displays */}
            <Box 
              component="a"
              href="#"
              sx={{ 
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                gap: 2
              }}
            >
              <Box 
                component="img"
                src="/barber_logo.jpg"
                alt="Premier Salon & Barbershop Logo"
                sx={{ 
                  height: { xs: 45, sm: 55, md: 65 }, 
                  width: 'auto',
                  borderRadius: '50%',
                  border: '1px solid var(--accent-primary)',
                  transition: 'transform 0.3s ease',
                  '&:hover': { transform: 'scale(1.05)' }
                }}
              />
              <Typography 
                variant="h6" 
                sx={{ 
                  color: 'var(--text-light)', 
                  fontWeight: 900, 
                  letterSpacing: 2,
                  display: { xs: 'none', md: 'block' },
                  fontSize: '1.25rem',
                  fontFamily: '"Cinzel", serif'
                }}
              >
                PREMIER
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 2 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                href={item.path}
                sx={{ 
                  color: 'var(--text-silver)', 
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  '&:hover': { color: 'var(--text-light)', bgcolor: 'rgba(212, 175, 55, 0.08)' } 
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button 
              variant="contained" 
              href="#contact"
              sx={{ 
                bgcolor: 'var(--accent-primary)', 
                color: '#000000',
                ml: 2,
                px: 3.5,
                fontWeight: 750,
                '&:hover': { bgcolor: 'var(--accent-highlight)' } 
              }}
            >
              Schedule Appointment
            </Button>
          </Box>
        </Toolbar>
      </Container>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: '100%', 
            bgcolor: 'var(--bg-primary)',
            backgroundImage: 'none'
          },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
}

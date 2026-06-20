import React from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';

export default function Hero() {
  return (
    <Box 
      id="hero"
      sx={{ 
        pt: { xs: 15, md: 22 }, 
        pb: { xs: 12, md: 20 }, 
        background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.08) 0%, var(--bg-primary) 75%)',
        textAlign: 'center',
        width: '100%',
                position: 'relative',
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: '5%',
          width: '90%',
          height: '1px',
          bgcolor: 'var(--border-color)',
        }
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <Typography variant="overline" sx={{ color: 'var(--accent-primary)', fontWeight: 800, letterSpacing: 4, mb: 2, fontSize: '0.9rem' }}>
            THE ART OF SHARP GROOMING
          </Typography>
          <Typography 
            variant="h1" 
            sx={{ 
              fontSize: { xs: '2.8rem', md: '5rem' },
              mb: 3,
              fontWeight: 900,
              background: 'linear-gradient(to right, #FFFFFF 30%, var(--accent-highlight) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.15,
              fontFamily: '"Cinzel", serif',
            }}
          >
            Heritage, Precision <br /> & Modern Style
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              maxWidth: '800px', 
              mb: 5, 
              color: 'var(--text-silver)',
              fontSize: { xs: '1.1rem', md: '1.4rem' },
              lineHeight: 1.7,
              fontFamily: '"Inter", sans-serif',
              fontWeight: 400
            }}
          >
            Welcome to Premier Salon & Barbershop, where classic barbering heritage meets contemporary styling. 
            Enjoy custom cuts, hot towel shaves, and precise lineups tailored by master craftsmen in a premium atmosphere.
          </Typography>
          
          <Typography 
            variant="body2" 
            sx={{ 
              mb: 6, 
              color: 'var(--accent-primary)', 
              fontWeight: 700, 
              letterSpacing: 2,
              textTransform: 'uppercase',
              fontSize: { xs: '0.8rem', md: '0.95rem' }
            }}
          >
            Open Tuesday – Saturday · Located in Providence, RI
          </Typography>

          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={3} 
            sx={{ 
              width: '100%', 
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <a href="#contact" className="btn-primary" style={{ minWidth: '240px', padding: '16px 32px' }}>
              Schedule Appointment
            </a>
            <a href="#services" className="btn-secondary" style={{ minWidth: '240px', padding: '15px 30px' }}>
              Explore Menu
            </a>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

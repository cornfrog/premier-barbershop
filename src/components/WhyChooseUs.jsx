import React from 'react';
import { Box, Typography, Container, Grid, Avatar } from '@mui/material';

const BarbersIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const LoungeIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h12l-2 9H8L6 3z" />
    <path d="M10 12v8M8 20h8" />
    <line x1="9" y1="7" x2="15" y2="7" />
  </svg>
);

const PrecisionIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" />
  </svg>
);

const ProductsIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a7 7 0 0 0 7-7V9a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v6a7 7 0 0 0 7 7z" />
    <path d="M9 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" />
    <line x1="9" y1="12" x2="15" y2="12" />
  </svg>
);

const features = [
  {
    title: 'Master Barbering',
    description: 'Our team is trained in heritage Italian shave methods and modern blending/fading techniques.',
    icon: <BarbersIcon />
  },
  {
    title: 'Precision Lineups',
    description: 'Millimeter-perfect details custom-sculpted to your hairline, head shape, and facial features.',
    icon: <PrecisionIcon />
  },
  {
    title: 'Lounge Atmosphere',
    description: 'Relax in custom leather barber chairs with complimentary espresso, whiskey, or cold drinks.',
    icon: <LoungeIcon />
  },
  {
    title: 'Premium Styling',
    description: 'We wash, condition, and style using premium growth stimulating products and high-hold pomades.',
    icon: <ProductsIcon />
  }
];

const barbers = [
  {
    name: 'Angelo',
    role: 'Founder & Master Barber',
    specialty: 'Fades, Hot Towel Shaves & Face Massages',
    bio: "Known as 401's finest, Angelo combines classical Italian shaving heritage with sharp, modern styling. He is dedicated to perfect, clean lineups.",
    initials: 'A'
  },
  {
    name: 'Marcus',
    role: 'Senior Stylist',
    specialty: 'Scissor Work, Texturing & Modern Flow',
    bio: 'Marcus has years of high-end salon experience, specializing in flow styling, detailed scissor texturing, and custom hair designs.',
    initials: 'M'
  },
  {
    name: 'Julian',
    role: 'Beard & Shave Specialist',
    specialty: 'Straight Razor Sculpting & Facial Care',
    bio: 'Julian is dedicated to hot towel facial treatments, clay masks, scalp massages, and traditional straight razor detailing.',
    initials: 'J'
  }
];

export default function WhyChooseUs() {
  return (
    <Box sx={{ bgcolor: 'var(--bg-secondary)', py: 12, borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <Container maxWidth="lg">
        {/* Core Values Grid */}
        <Typography 
          variant="h2" 
          sx={{ 
            textAlign: 'center', 
            mb: 8, 
            fontSize: { xs: '2.2rem', md: '3.5rem' },
            fontFamily: '"Cinzel", serif',
            fontWeight: 800
          }}
        >
          The Premier Standard
        </Typography>
        <Grid container spacing={6}>
          {features.map((feature, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <Box sx={{ mb: 2.5, p: 1.5, bgcolor: 'rgba(212, 175, 55, 0.05)', borderRadius: '4px', border: '1px solid rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {feature.icon}
                </Box>
                <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 700, color: '#FFFFFF', fontFamily: '"Cinzel", serif', fontSize: '1.1rem' }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--text-silver)', lineHeight: 1.7 }}>
                  {feature.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Barbers Sub-section */}
        <Typography 
          variant="h2" 
          sx={{ 
            textAlign: 'center', 
            mt: 12,
            mb: 8, 
            fontSize: { xs: '2.2rem', md: '3.5rem' },
            fontFamily: '"Cinzel", serif',
            fontWeight: 800
          }}
        >
          Meet the Craftsmen
        </Typography>
        <Grid container spacing={4}>
          {barbers.map((barber, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <Box 
                className="glass-card" 
                sx={{ 
                  p: 4.5, 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  textAlign: 'center',
                  border: '1px solid var(--border-color)',
                  position: 'relative'
                }}
              >
                <Avatar 
                  sx={{ 
                    bgcolor: 'var(--accent-primary)', 
                    color: '#000000', 
                    fontWeight: 900, 
                    width: 70, 
                    height: 70, 
                    fontSize: '1.8rem',
                    fontFamily: '"Cinzel", serif',
                    border: '2px solid var(--accent-highlight)',
                    mb: 3
                  }}
                >
                  {barber.initials}
                </Avatar>
                <Typography variant="h5" sx={{ mb: 1, fontWeight: 700, color: '#FFFFFF', fontFamily: '"Cinzel", serif' }}>
                  {barber.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--accent-primary)', fontWeight: 650, mb: 1, fontSize: '0.85rem', letterSpacing: 1, textTransform: 'uppercase' }}>
                  {barber.role}
                </Typography>
                <Typography variant="caption" sx={{ color: 'var(--text-silver)', fontStyle: 'italic', mb: 3, display: 'block', borderBottom: '1px solid var(--border-color)', pb: 2, width: '100%' }}>
                  Specialty: {barber.specialty}
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--text-silver)', lineHeight: 1.7 }}>
                  {barber.bio}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

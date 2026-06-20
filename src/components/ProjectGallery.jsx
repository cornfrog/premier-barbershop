import React, { useState } from 'react';
import { Box, Typography, Container, Grid, Tabs, Tab, Button } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';

// Organise items by Instagram accounts. Paste actual image URLs or local assets directly here.
const lookbookData = {
  the_barber_401: {
    instagramUrl: 'https://www.instagram.com/the_barber_401?igsh=MXB3aHBlYzY0dzdzZg==',
    label: '@the_barber_401',
    items: [
      { id: 101, image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600' }, // REPLACE WITH ACTUAL INSTAGRAM IMAGE URL
      { id: 102, image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600' }, 
      { id: 103, image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=600' },
      { id: 104, image: 'https://images.unsplash.com/photo-1517832606589-7a598b389203?q=80&w=600' },
    ]
  },
  premiersalonbarbershop: {
    instagramUrl: 'https://www.instagram.com/premiersalonbarbershop?igsh=ZmRubmxob2t6dThy',
    label: '@premiersalonbarbershop',
    items: [
      { id: 201, image: 'https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?q=80&w=600' }, 
      { id: 202, image: 'https://images.unsplash.com/photo-1605497746444-ac9da58d740b?q=80&w=600' },
      { id: 203, image: 'https://images.unsplash.com/photo-1534774592507-488885376ad3?q=80&w=600' },
      { id: 204, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600' },
    ]
  },
};

function LookbookCard({ item, profileUrl }) {
  return (
    <Box 
      component="a"
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ 
        display: 'block',
        overflow: 'hidden', 
        position: 'relative',
        borderRadius: '4px',
        border: '1px solid var(--border-color)',
        height: '350px',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
          borderColor: 'var(--accent-primary)',
          boxShadow: '0 12px 30px rgba(212, 175, 55, 0.15)'
        },
        '&:hover img': { transform: 'scale(1.04)' },
        '&:hover .overlay': { opacity: 1 }
      }}
    >
      <Box sx={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
        <Box
          component="img"
          src={item.image}
          alt="Instagram Post"
          sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
        {/* Simplified Overlay: Just brings up an Instagram icon tint on hover */}
        <Box 
          className="overlay"
          sx={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0, transition: 'opacity 0.3s ease'
          }}
        >
          <InstagramIcon sx={{ color: 'var(--accent-primary)', fontSize: '3rem' }} />
        </Box>
      </Box>
    </Box>
  );
}

export default function ProjectGallery() {
  const accountKeys = Object.keys(lookbookData);
  const [activeTab, setActiveTab] = useState(accountKeys[0]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const currentAccount = lookbookData[activeTab];

  return (
    <Box id="lookbook" className="section-padding" sx={{ bgcolor: 'var(--bg-primary)' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ textAlign: 'center', mb: 2, fontSize: { xs: '2.2rem', md: '3.5rem' }, fontFamily: '"Cinzel", serif', fontWeight: 800 }}>
          Our Gallery
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'center', mb: 5, color: 'var(--text-silver)', maxWidth: '600px', mx: 'auto', fontSize: { xs: '1rem', md: '1.2rem' } }}>
          Recent work from our team. Select a barber to view their Instagram gallery.
        </Typography>

        {/* Tab Switcher */}
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange}
            textColor="inherit"
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTabs-indicator': { bgcolor: 'var(--accent-primary)' },
              '& .MuiTab-root': {
                color: 'var(--text-silver)',
                fontFamily: '"Cinzel", serif',
                fontWeight: 700,
                fontSize: '1rem',
                mx: 1,
                '&.Mui-selected': { color: 'var(--accent-highlight)' }
              }
            }}
          >
            {accountKeys.map((key) => (
              <Tab key={key} value={key} label={lookbookData[key].label} />
            ))}
          </Tabs>
        </Box>

        {/* View on Instagram Link Header */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
          <Button
            component="a"
            href={currentAccount.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            startIcon={<InstagramIcon />}
            sx={{
              borderColor: 'var(--border-color)', color: 'var(--text-light)', px: 4, py: 1.5,
              textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700,
              '&:hover': {
                borderColor: 'var(--accent-primary)', bgcolor: 'rgba(212, 175, 55, 0.05)', color: 'var(--accent-highlight)'
              }
            }}
          >
            Open Instagram Profile
          </Button>
        </Box>

        {/* Lookbook Display Grid */}
        <Grid container spacing={3}>
          {currentAccount.items.map((item) => (
            <Grid key={item.id} item xs={12} sm={6} md={3}>
              <LookbookCard item={item} profileUrl={currentAccount.instagramUrl} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
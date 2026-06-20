import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';
import products from '../products.json';

const ClipperIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 5h8v2H8V5z" />
    <path d="M9 7v11c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2V7H9z" />
    <path d="M7 3h10M9 3v2M11 3v2M13 3v2M15 3v2" />
    <path d="M12 20v2" />
  </svg>
);

const ShearsIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="18" r="3" />
    <path d="M8.5 15.5L18 4" />
    <circle cx="18" cy="18" r="3" />
    <path d="M15.5 15.5L6 4" />
    <circle cx="12" cy="11" r="1" fill="var(--accent-primary)" />
  </svg>
);

const RazorIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20l7-7" />
    <path d="M9 9l11-4-2 7-11 3V9z" />
    <circle cx="12" cy="12" r="1" fill="var(--accent-primary)" />
  </svg>
);

const services = [
  {
    title: 'Full Service Cut',
    price: '$45',
    description: 'Our signature service. A precise haircut, steaming hot towel treatment, relaxing face massage, exfoliating facial, and professional wash using organic conditioner, shampoo, and hair stimulating products.',
    icon: <ClipperIcon />
  },
  {
    title: 'Beard Trim & Shave',
    price: '$30',
    description: 'Traditional straight-razor shave or precise beard shaping with steaming hot towels, pre-shave essential oils, rich warm lather, and soothing post-shave balm treatment.',
    icon: <RazorIcon />
  },
  {
    title: 'Haircut & Beard Combo',
    price: '$65',
    description: 'The ultimate grooming refresh. Combine our signature Full Service Cut with custom beard trimming, straight-razor lineup, and steam hot towels.',
    icon: <ShearsIcon />
  }
];

export default function Services() {
  return (
    <Box id="services" className="section-padding" sx={{ bgcolor: 'var(--bg-primary)', position: 'relative' }}>
      {/* Services Section */}
      <Container maxWidth="lg">
        <Typography 
          variant="h2" 
          sx={{ 
            textAlign: 'center', 
            mb: 2, 
            fontSize: { xs: '2.2rem', md: '3.5rem' },
            fontFamily: '"Cinzel", serif',
            fontWeight: 800
          }}
        >
          Grooming Menu
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            textAlign: 'center', 
            mb: 8, 
            color: 'var(--text-silver)', 
            maxWidth: '700px', 
            mx: 'auto',
            fontSize: { xs: '1rem', md: '1.2rem' }
          }}
        >
          Meticulous cuts, clean shaves, and premium styling treatments designed for the modern gentleman.
        </Typography>
        
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <Box 
                className="glass-card" 
                sx={{ 
                  p: 4.5, 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'flex-start',
                  border: '1px solid var(--border-color)',
                  position: 'relative'
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', mb: 3 }}>
                  <Box>{service.icon}</Box>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 800, 
                      color: 'var(--accent-primary)',
                      fontFamily: '"Cinzel", serif'
                    }}
                  >
                    {service.price}
                  </Typography>
                </Box>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    mb: 2, 
                    fontWeight: 700, 
                    color: '#FFFFFF',
                    fontFamily: '"Cinzel", serif'
                  }}
                >
                  {service.title}
                </Typography>
                <Typography variant="body1" sx={{ color: 'var(--text-silver)', lineHeight: 1.7 }}>
                  {service.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Products Retail Section */}
        <Box sx={{ mt: 16 }}>
          <Typography 
            variant="h2" 
            sx={{ 
              textAlign: 'center', 
              mb: 2, 
              fontSize: { xs: '2.2rem', md: '3.5rem' },
              fontFamily: '"Cinzel", serif',
              fontWeight: 800
            }}
          >
            Retail Products
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              textAlign: 'center', 
              mb: 8, 
              color: 'var(--text-silver)', 
              maxWidth: '700px', 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.2rem' }
            }}
          >
            Take the barbershop experience home. Professional-grade styling and scalp formulations used in our chairs.
          </Typography>

          <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 5 }}>
                <Box 
                  className="glass-card" 
                  sx={{ 
                    p: 4.5, 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: { xs: 'column', md: 'row' }, 
                    gap: 3.5,
                    alignItems: 'center',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {/* Product Image */}
                  <Box 
                    sx={{ 
                      width: { xs: '100%', md: '140px' }, 
                      height: '140px', 
                      borderRadius: '4px', 
                      overflow: 'hidden',
                      flexShrink: 0,
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </Box>

                  {/* Product Info & CTA */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, height: '100%', justifyContent: 'space-between', width: '100%' }}>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1, width: '100%' }}>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            fontWeight: 800, 
                            color: '#FFFFFF', 
                            fontFamily: '"Cinzel", serif',
                            fontSize: '1.15rem' 
                          }}
                        >
                          {product.name}
                        </Typography>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            fontWeight: 800, 
                            color: 'var(--accent-primary)',
                            fontFamily: '"Cinzel", serif',
                            ml: 2 
                          }}
                        >
                          {product.price}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: 'var(--text-silver)', lineHeight: 1.6, mb: 3 }}>
                        {product.description}
                      </Typography>
                    </Box>
                    
                    <a 
                      href={product.stripeUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-primary" 
                      style={{ width: '100%', display: 'block', textAlign: 'center' }}
                    >
                      Buy Now
                    </a>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

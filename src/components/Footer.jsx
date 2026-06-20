import React from 'react';
import { Box, Container, Typography, Link, IconButton, Grid } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const TikTokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  return (
    <Box sx={{ bgcolor: 'var(--bg-primary)', pt: 10, pb: 6, borderTop: '1px solid var(--border-color)' }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} sx={{ justifyContent: 'space-between' }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 3 }}>
              <Box
                component="img"
                src="/barber_logo.jpg"
                alt="Premier Salon & Barbershop Logo"
                sx={{
                  height: { xs: 55, md: 70 },
                  width: 'auto',
                  borderRadius: '50%',
                  border: '1px solid var(--accent-primary)'
                }}
              />
            </Box>
            <Typography variant="body2" sx={{ color: 'var(--text-silver)', mb: 4, maxWidth: 350, lineHeight: 1.8 }}>
              Premier Salon & Barbershop delivers the ultimate grooming experience in Providence. Specializing in classic cuts, modern fades, and traditional straight razor shaves with master craftsmanship.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <IconButton
                component="a"
                href="https://www.instagram.com/premiersalonbarbershop"
                target="_blank"
                rel="noopener noreferrer"
                title="@premiersalonbarbershop"
                sx={{ bgcolor: 'rgba(212, 175, 55, 0.05)', color: 'var(--accent-primary)', border: '1px solid rgba(212, 175, 55, 0.1)', '&:hover': { bgcolor: 'var(--accent-primary)', color: 'black' } }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.instagram.com/the_barber_401"
                target="_blank"
                rel="noopener noreferrer"
                title="@the_barber_401"
                sx={{ bgcolor: 'rgba(212, 175, 55, 0.05)', color: 'var(--accent-primary)', border: '1px solid rgba(212, 175, 55, 0.1)', '&:hover': { bgcolor: 'var(--accent-primary)', color: 'black' } }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                component="a"
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                title="TikTok"
                sx={{ bgcolor: 'rgba(212, 175, 55, 0.05)', color: 'var(--accent-primary)', border: '1px solid rgba(212, 175, 55, 0.1)', '&:hover': { bgcolor: 'var(--accent-primary)', color: 'black' } }}
              >
                <TikTokIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 5, md: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFFFFF', mb: 3, fontFamily: '"Cinzel", serif' }}>
              Hours of Operation
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <AccessTimeIcon sx={{ color: 'var(--accent-primary)', fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" sx={{ color: '#FFFFFF', fontWeight: 600 }}>Tuesday – Friday</Typography>
                  <Typography variant="caption" sx={{ color: 'var(--text-silver)' }}>9:00 AM – 7:00 PM</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <AccessTimeIcon sx={{ color: 'var(--accent-primary)', fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" sx={{ color: '#FFFFFF', fontWeight: 600 }}>Saturday</Typography>
                  <Typography variant="caption" sx={{ color: 'var(--text-silver)' }}>9:00 AM – 5:00 PM</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <AccessTimeIcon sx={{ color: 'var(--text-muted)', fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" sx={{ color: 'var(--text-muted)', fontWeight: 600 }}>Sunday & Monday</Typography>
                  <Typography variant="caption" sx={{ color: 'var(--text-muted)' }}>Closed</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 7, md: 4 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFFFFF', mb: 3, fontFamily: '"Cinzel", serif' }}>
              Our Location
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <LocationOnIcon sx={{ color: 'var(--accent-primary)' }} />
                <Typography variant="body2" sx={{ color: 'var(--text-silver)', lineHeight: 1.6 }}>
                  5 Algonquin St<br />
                  Providence, RI 02907
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <PhoneIcon sx={{ color: 'var(--accent-primary)' }} />
                <Typography variant="body2" sx={{ color: 'var(--text-silver)' }}>
                  (401) 771-5217
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <EmailIcon sx={{ color: 'var(--accent-primary)' }} />
                <Typography variant="body2" sx={{ color: 'var(--text-silver)' }}>
                  appointments@premierbarbershop.com
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: 10, pt: 4, borderTop: '1px solid #2B2B2B', textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Premier Salon & Barbershop. All rights reserved. | Luxury Men's Grooming
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

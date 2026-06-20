import React, { useState, useRef } from 'react';
import { Box, Typography, Container, TextField, MenuItem, Button, Stack, Grid, Alert } from '@mui/material';
import emailjs from '@emailjs/browser';

const services = [
  { value: 'signature-cut', label: 'The Signature Cut ($45)' },
  { value: 'beard-shave', label: 'Beard & Shave ($35)' },
  { value: 'premier-treatment', label: 'The Premier Treatment ($75)' },
];

const inputStyles = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(10, 10, 10, 0.6)',
    borderRadius: '4px',
    color: 'var(--text-light)',
    transition: 'all 0.3s ease',
    '& fieldset': { borderColor: 'var(--border-color)' },
    '&:hover fieldset': { borderColor: 'var(--accent-primary)' },
    '&.Mui-focused fieldset': {
      borderColor: 'var(--accent-highlight)',
      boxShadow: '0 0 15px rgba(212, 175, 55, 0.15)',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'var(--text-silver)',
    '&.Mui-focused': { color: 'var(--accent-highlight)' },
  },
  '& .MuiSelect-icon': { color: 'var(--text-silver)' },
};

const menuProps = {
  disableScrollLock: true,
  PaperProps: {
    sx: {
      bgcolor: '#0C0C0C', 
      color: 'var(--text-light)',
      borderRadius: '4px',
      border: '1px solid var(--border-color)',
      marginTop: '8px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
      '& .MuiMenuItem-root': {
        padding: '12px 20px',
        '&:hover': { bgcolor: 'rgba(212, 175, 55, 0.1)' },
        '&.Mui-selected': {
          bgcolor: 'rgba(212, 175, 55, 0.25)',
          '&:hover': { bgcolor: 'rgba(212, 175, 55, 0.35)' },
        },
      },
    },
  },
};

export default function ContactSection() {
  const formRef = useRef();
  
  // Form Control State
  const [formData, setFormData] = useState({
    user_name: '',
    user_phone: '',
    user_email: '',
    user_service: '',
    user_notes: ''
  });
  
  // Status State for user feedback
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    // 📝 Log the captured form data immediately on submit button click
    console.log(' Form submitted! Data captured:', formData);

    // REPLACE THESE WITH YOUR ACTUAL EMAILJS CREDENTIALS
    const SERVICE_ID = 'YOUR_SERVICE_ID';
    const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
    const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
        // 📝 Log successful API response
        console.log('EmailJS Success Status:', result.status, result.text);
        setStatus({ type: 'success', message: 'Appointment request submitted successfully!' });
        setFormData({ user_name: '', user_phone: '', user_email: '', user_service: '', user_notes: '' });
      })
      .catch((error) => {
        // 📝 Log errors if EmailJS fails
        console.error('EmailJS Error details:', error);
        setStatus({ type: 'error', message: 'Failed to send request. Please try calling the shop directly.' });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Box id="contact" className="section-padding" sx={{ bgcolor: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative background glow */}
      <Box sx={{ 
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '800px', height: '800px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Centered Content Wrapper */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          
          {/* Header Text - Centered */}
          <Box sx={{ textAlign: 'center', mb: 8, maxWidth: '800px' }}>
            <Typography variant="overline" sx={{ color: 'var(--accent-primary)', fontWeight: 800, letterSpacing: 4 }}>
              APPOINTMENT BOOKING
            </Typography>
            <Typography variant="h2" sx={{ mb: 3, fontSize: { xs: '2.2rem', md: '3.8rem' }, fontWeight: 900, lineHeight: 1.15, fontFamily: '"Cinzel", serif' }}>
              Reserve Your Chair
            </Typography>
            <Typography variant="body1" sx={{ color: 'var(--text-silver)', fontSize: '1.2rem', lineHeight: 1.8, mb: 4 }}>
              Experience the standard in premium men's grooming. Fill out the reservation request form below, or call the shop directly for same-day availability.
            </Typography>
            
            <Box sx={{ p: 3, px: 6, borderRadius: '4px', bgcolor: 'rgba(10, 10, 10, 0.5)', border: '1px solid var(--border-color)', display: 'inline-block' }}>
              <Typography variant="body2" sx={{ color: 'var(--text-silver)', textTransform: 'uppercase', letterSpacing: 2, mb: 0.5, fontWeight: 700 }}>
                Direct Line
              </Typography>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', sm: '2.5rem' }, fontWeight: 900, color: 'var(--accent-primary)', lineHeight: 1, fontFamily: '"Cinzel", serif' }}>
                (401) 771-5217
              </Typography>
            </Box>
          </Box>
          
          {/* Form Container */}
          <Box 
            component="form"
            ref={formRef}
            onSubmit={handleSendEmail}
            sx={{ 
              p: { xs: 4, md: 8 }, borderRadius: '4px',
              background: 'linear-gradient(145deg, rgba(10, 10, 10, 0.8) 0%, rgba(0, 0, 0, 0.95) 100%)',
              backdropFilter: 'blur(20px)', border: '1px solid var(--border-color)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)', width: '100%', maxWidth: '750px'
            }}
          >
            <Stack spacing={3.5}>
              {status.type && (
                <Alert severity={status.type} variant="outlined" sx={{ color: 'var(--text-light)', borderColor: status.type === 'success' ? 'var(--accent-primary)' : '#ef5350' }}>
                  {status.message}
                </Alert>
              )}

              <Grid container spacing={3.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required label="Full Name" name="user_name" value={formData.user_name} onChange={handleChange} variant="outlined" sx={inputStyles} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required label="Phone Number" name="user_phone" value={formData.user_phone} onChange={handleChange} variant="outlined" sx={inputStyles} />
                </Grid>
              </Grid>
              
              <TextField fullWidth required type="email" label="Email Address" name="user_email" value={formData.user_email} onChange={handleChange} variant="outlined" sx={inputStyles} />
              
              <TextField
                select
                fullWidth
                required
                label="Choose Grooming Service"
                name="user_service"
                value={formData.user_service}
                onChange={handleChange}
                variant="outlined"
                sx={inputStyles}
                slotProps={{ select: { MenuProps: menuProps } }}
              >
                {services.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Special instructions or preferred barber..."
                name="user_notes"
                value={formData.user_notes}
                onChange={handleChange}
                variant="outlined"
                sx={inputStyles}
              />

              <Box sx={{ pt: 1 }}>
                <Button 
                  fullWidth 
                  type="submit"
                  disabled={loading}
                  variant="contained" 
                  size="large"
                  sx={{ 
                    py: 2.2, bgcolor: 'var(--accent-primary)', color: '#000000',
                    '&:hover': { bgcolor: 'var(--accent-highlight)', transform: 'translateY(-2px)', boxShadow: '0 10px 20px rgba(212, 175, 55, 0.25)' },
                    transition: 'all 0.3s ease', fontWeight: 850, fontSize: '1.05rem', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: 2
                  }}
                >
                  {loading ? 'Sending Request...' : 'Request Appointment'}
                </Button>
              </Box>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
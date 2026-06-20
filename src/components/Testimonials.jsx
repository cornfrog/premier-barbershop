import React, { useState } from 'react';
import { Box, Typography, Container, Grid, Avatar, Button } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

const testimonials = [
  {
    name: 'Marcus Vance',
    role: 'Executive',
    text: `The Premier Treatment is a complete game changer. The attention to detail during the skin fade is second to none, and the hot towel shave is pure relaxation. The atmosphere is premium, clean, and highly professional. Best barbershop experience in Boston.`,
    initials: 'MV'
  },
  {
    name: 'Christian Cole',
    role: 'Creative Director',
    text: `Finding a barber who understands hair texture, head shape, and precise lineups is rare. The master barbers here are true craftsmen. Every joint, lineup, and fade is handled with absolute care. The vinyl jazz background is a perfect touch.`,
    initials: 'CC'
  },
  {
    name: 'Julian Reyes',
    role: 'Entrepreneur',
    text: `I’ve been a regular here since they opened. The Signature Cut is consistently flawless. I appreciate that they value my time, run exactly on schedule, and deliver an outstanding experience every single time. It's the standard.`,
    initials: 'JR'
  }
];

function TestimonialCard({ testimonial }) {
  const [expanded, setExpanded] = useState(false);
  const CHAR_LIMIT = 150;
  const isLongText = testimonial.text.length > CHAR_LIMIT;

  return (
    <Box 
      className="glass-card" 
      sx={{ 
        p: 4.5, 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative',
        border: '1px solid var(--border-color)',
      }}
    >
      <FormatQuoteIcon sx={{ fontSize: 40, color: 'var(--accent-primary)', opacity: 0.3, mb: 2 }} />
      
      <Box sx={{ flexGrow: 1, mb: 3 }}>
        <Typography variant="body1" sx={{ color: 'var(--text-silver)', fontStyle: 'italic', lineHeight: 1.7, fontSize: '0.95rem' }}>
          "{!isLongText || expanded ? testimonial.text : `${testimonial.text.substring(0, CHAR_LIMIT)}...`}"
        </Typography>
        
        {isLongText && (
          <Button 
            onClick={() => setExpanded(!expanded)}
            sx={{ 
              color: 'var(--accent-primary)', 
              p: 0, 
              mt: 1, 
              fontSize: '0.85rem', 
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' }
            }}
          >
            {expanded ? 'Show Less' : 'Show More'}
          </Button>
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 'auto', pt: 2, borderTop: '1px solid var(--border-color)' }}>
        <Avatar sx={{ bgcolor: 'var(--accent-primary)', color: '#000000', fontWeight: 800, width: 44, height: 44 }}>
          {testimonial.initials}
        </Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFFFFF', fontFamily: '"Cinzel", serif', fontSize: '0.95rem' }}>
            {testimonial.name}
          </Typography>
          <Typography variant="caption" sx={{ color: 'var(--text-silver)', letterSpacing: 0.5, textTransform: 'uppercase', fontSize: '0.75rem' }}>
            {testimonial.role}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function Testimonials() {
  return (
    <Box sx={{ bgcolor: 'var(--bg-secondary)', py: 12, borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <Container maxWidth="lg">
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
          Reviews
        </Typography>
        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <TestimonialCard testimonial={testimonial} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

import React from 'react';
import { Box } from '@mui/material';

// Sections
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import ProjectGallery from '../components/ProjectGallery';
import Testimonials from '../components/Testimonials';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <Box sx={{ width: '100%', overflowX: 'hidden' }}>
      <Hero />
      <Services />
      <WhyChooseUs />
      <ProjectGallery />
      <Testimonials />
      <ContactSection />
    </Box>
  );
}

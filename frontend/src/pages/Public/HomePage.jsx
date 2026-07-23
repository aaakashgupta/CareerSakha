import React from 'react';
import Hero from '../../components/user/Hero.jsx';
import Feature from '../../components/user/Feature.jsx';
import WhyChoose from '../../components/user/WHYChoose.jsx';
import FAQ from '../../components/user/FAQ.jsx';
import CTA from '../../components/user/CTA.jsx';

function HomePage() {
  return (
   <div>
    <Hero />
    <Feature />
    <WhyChoose />
    <FAQ />
    <CTA />
   </div>
  );
}

export default HomePage;
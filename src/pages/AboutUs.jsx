import React from 'react';
import { motion } from 'framer-motion';
import Founder from '../components/Founder';

const AboutUs = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ paddingTop: '4rem', paddingBottom: '3rem' }}
    >
      <section className="container text-center">
        <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>About <span className="text-accent">Us</span></h1>
        <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.6', fontSize: '0.95rem' }}>
          Help Them Educational Foundation is a faith based non-profit organization in Ghana focused on empowering learners through holistic education, discipleship and mentorship, guidance, and personal development. We believe every child deserves the opportunity to succeed regardless of their financial background.
        </p>
      </section>

      <section className="container">
        <Founder />
      </section>
    </motion.div>
  );
};

export default AboutUs;

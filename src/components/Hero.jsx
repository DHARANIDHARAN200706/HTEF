import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero-section flex flex-col justify-center items-center text-center" style={{ minHeight: '100vh', position: 'relative' }}>
      <div className="parallax-bg"></div>
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-accent text-lg" style={{ letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Help Them Educational Foundation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ marginBottom: '4rem' }}
        >
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Medie Presbyterian Basic School 1</p>
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Registration No: CG009050225</p>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Medie – Accra, Ghana, West Africa</p>
        </motion.div>

        <div className="animated-text-sequence" style={{ minHeight: '150px', marginBottom: '3rem' }}>
          <motion.h1 
            className="heading-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
            transition={{ duration: 4, times: [0, 0.2, 0.8, 1], repeat: Infinity, repeatDelay: 8 }}
            style={{ position: 'absolute', left: 0, right: 0 }}
          >
            "15 High-Performing Students"
          </motion.h1>
          
          <motion.h1 
            className="heading-lg text-accent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
            transition={{ duration: 4, times: [0, 0.2, 0.8, 1], delay: 4, repeat: Infinity, repeatDelay: 8 }}
            style={{ position: 'absolute', left: 0, right: 0 }}
          >
            "Facing Academic Decline"
          </motion.h1>

          <motion.h1 
            className="heading-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
            transition={{ duration: 4, times: [0, 0.2, 0.8, 1], delay: 8, repeat: Infinity, repeatDelay: 8 }}
            style={{ position: 'absolute', left: 0, right: 0 }}
          >
            "Because Opportunity Should Not Depend On Circumstance"
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          style={{ marginTop: '5rem' }}
        >
          <Link to="/donate" className="btn">Support Their Future</Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { motion } from 'framer-motion';

const InvestmentFocus = () => {
  return (
    <section className="container section-padding text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="heading-xl">Where Your Support<br/><span className="text-accent">Creates Change</span></h2>
        
        <div className="grid gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginTop: '4rem', textAlign: 'left' }}>
          <motion.div 
            className="glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="heading-md" style={{ color: 'var(--color-accent)' }}>Funding Supports:</h3>
            <ul className="text-lg text-muted" style={{ listStyle: 'none', padding: 0, marginTop: '1.5rem', lineHeight: '2' }}>
              <li>• Nutrition Support</li>
              <li>• Educational Materials</li>
              <li>• STEAM Technology Training</li>
              <li>• School Infrastructure</li>
              <li>• Career Development</li>
              <li>• Mentorship Programs</li>
              <li>• Operational Support</li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="glass-card flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="heading-md" style={{ color: 'var(--color-accent)', marginBottom: '1.5rem' }}>Students Supported:</h3>
            <p className="text-lg text-muted mb-2">8 Junior High School Students</p>
            <p className="text-lg text-muted mb-8">5 Senior High School Students</p>
            
            <h4 className="text-sm uppercase tracking-wider text-muted mb-2" style={{ letterSpacing: '2px' }}>Total Beneficiaries:</h4>
            <p className="heading-xl" style={{ fontSize: '2.5rem', color: '#fff', margin: 0 }}>13 Vulnerable Learners</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default InvestmentFocus;

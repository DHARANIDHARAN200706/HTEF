import React from 'react';
import { motion } from 'framer-motion';

const Approach = () => {
  return (
    <section className="container section-padding text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="heading-xl">What We <span className="text-accent">Do</span></h2>
        <p className="text-lg" style={{ maxWidth: '600px', margin: '0 auto', marginBottom: '3rem' }}>
          We address both immediate needs and long-term development through our core programs.
        </p>
        <div className="flex flex-wrap justify-center gap-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {['Provide after school remedial classes', 'Mentor and guide students through discipleship', 'Promote digital literacy skills', 'Promote talent and skill development', 'Encourage leadership and entrepreneurship'].map((item, i) => (
            <motion.span 
              key={item} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card" 
              style={{ padding: '0.75rem 1.5rem', borderRadius: '100px', fontSize: '0.95rem', color: 'var(--color-text)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
            >
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Approach;

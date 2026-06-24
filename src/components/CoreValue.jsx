import React from 'react';
import { motion } from 'framer-motion';

const CoreValue = () => {
  return (
    <section className="section-padding flex items-center justify-center text-center" style={{ minHeight: '60vh', backgroundColor: 'var(--color-bg-dark)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '2rem', fontSize: '1rem' }}>
            Core Value
          </h2>
          
          <h3 className="heading-xl text-accent" style={{ marginBottom: '2rem' }}>Integrity</h3>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{ maxWidth: '800px', margin: '0 auto' }}
          >
            <p className="heading-md" style={{ fontWeight: '300', lineHeight: '1.4', marginBottom: '1.5rem' }}>
              "Integrity is our core value not only in words but in action."
            </p>
            <p className="text-lg text-accent" style={{ fontStyle: 'italic' }}>
              We believe in accountability, transparency, trust and honesty therefore every resources we receive to impact and transform vulnerable learners is sorely use for such purpose.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreValue;

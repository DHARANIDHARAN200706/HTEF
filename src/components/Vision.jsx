import React from 'react';
import { motion } from 'framer-motion';

const Vision = () => {
  const text = "To eradicate poverty and fulfill the career destinies of vulnerable learners from High School to Tertiary Education.";
  
  const words = text.split(" ");

  return (
    <section className="section-padding flex items-center" style={{ minHeight: '80vh', backgroundColor: 'var(--color-bg-dark)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-md text-accent text-center" style={{ marginBottom: '4rem' }}>Beyond Survival. Towards Purpose.</h2>
          
          <div className="vision-text text-center" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h3 className="heading-md" style={{ lineHeight: '1.4', fontWeight: '300' }}>
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.1 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{
                    duration: 0.25,
                    delay: i * 0.05,
                  }}
                  style={{ display: 'inline-block', marginRight: '0.4rem' }}
                >
                  {word}
                </motion.span>
              ))}
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;

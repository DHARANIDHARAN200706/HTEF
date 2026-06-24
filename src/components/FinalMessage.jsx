import React from 'react';
import { motion } from 'framer-motion';

const FinalMessage = () => {
  return (
    <section className="flex flex-col justify-between text-center" style={{ minHeight: '100vh', backgroundColor: '#000', position: 'relative', padding: '4rem 0 2rem 0' }}>
      
      <div className="container flex-1 flex flex-col justify-center items-center">
        <div style={{ marginBottom: '4rem' }}>
          <motion.h2 
            className="heading-lg"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5 }}
            style={{ marginBottom: '2rem' }}
          >
            "This is not charity."
          </motion.h2>

          <motion.h2 
            className="heading-lg text-accent"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, delay: 2 }}
            style={{ marginBottom: '2rem' }}
          >
            "It is a legacy-building investment."
          </motion.h2>

          <motion.h2 
            className="heading-lg"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, delay: 4 }}
          >
            "Transforming vulnerable lives for generations through education, mentorship, opportunity, and hope."
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 6 }}
        >
          <a href="#partner" className="btn" style={{ padding: '1.5rem 3rem', fontSize: '1.25rem' }}>
            Become A Funding Partner
          </a>
        </motion.div>
      </div>

      <motion.footer 
        className="container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 7 }}
        style={{ marginTop: '4rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}
      >
        <div className="flex flex-col items-center justify-center gap-4 text-muted text-sm">
          <p style={{ fontWeight: '600', color: '#fff', fontSize: '1rem' }}>Help Them Educational Foundation</p>
          <p>Registration Number: CG009050225</p>
          <p>Medie, Accra, Ghana, West Africa</p>
        </div>
      </motion.footer>

    </section>
  );
};

export default FinalMessage;

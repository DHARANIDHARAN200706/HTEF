import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedValue = ({ end, prefix = "", suffix = "", duration = 2, delay = 0, isDecimal = false }) => {
  const [value, setValue] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (isInView && !started) {
      setTimeout(() => {
        setStarted(true);
      }, delay * 1000);
    }
  }, [isInView, delay, started]);

  useEffect(() => {
    if (!started) return;

    let startTime;
    let animationFrame;

    const updateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      if (progress < duration * 1000) {
        const nextValue = (progress / (duration * 1000)) * end;
        setValue(nextValue);
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setValue(end);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, started]);

  const formattedValue = isDecimal 
    ? value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.floor(value).toLocaleString('en-US');

  return <span ref={ref}>{prefix}{formattedValue}{suffix}</span>;
};

const TotalFunding = () => {
  return (
    <section className="flex items-center justify-center text-center" style={{ minHeight: '100vh', backgroundColor: 'var(--color-primary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '2rem', fontSize: '1.2rem' }}>
            The Opportunity To Change Lives
          </h2>
          
          <div style={{ marginBottom: '3rem' }}>
            <motion.h3 
              className="heading-xl text-accent" 
              style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', margin: 0, lineHeight: '1' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <AnimatedValue end={40500} prefix="GHC " duration={2.5} delay={0.5} />
            </motion.h3>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 3 }}
          >
            <p className="text-muted text-lg" style={{ marginBottom: '0.5rem' }}>INR Equivalent</p>
            <p className="heading-md" style={{ color: '#fff', marginBottom: '2rem' }}>
              <AnimatedValue end={340947.69} prefix="₹" duration={2} delay={3.5} isDecimal={true} />
            </p>
            <p className="text-lg text-muted" style={{ maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
              This investment provides nutrition, educational resources, STEAM equipment, mentorship, career guidance, and operational support for vulnerable learners throughout the academic year.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TotalFunding;

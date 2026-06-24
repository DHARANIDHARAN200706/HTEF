import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, UtensilsCrossed, Users, UserMinus, BookX } from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const updateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      if (progress < duration * 1000) {
        const nextCount = Math.min(Math.floor((progress / (duration * 1000)) * end), end);
        setCount(nextCount);
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}</span>;
};

const Challenge = () => {
  const barriers = [
    { icon: <UtensilsCrossed size={32} />, text: "Severe hunger" },
    { icon: <UserMinus size={32} />, text: "Lack of parental support" },
    { icon: <Users size={32} />, text: "Absence of guidance" },
    { icon: <BookX size={32} />, text: "No access to educational materials" }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-darker)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="heading-md text-accent">The Challenge</h2>
          <p className="text-lg text-muted" style={{ maxWidth: '800px', margin: '0 auto 4rem auto' }}>
            A recent survey at Medie Presbyterian Basic School 1 revealed a troubling trend:
          </p>
        </motion.div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="glass-card text-center flex flex-col justify-center items-center"
            style={{ minHeight: '350px' }}
          >
            <div className="icon-wrapper" style={{ width: '100px', height: '100px', borderRadius: '50%' }}>
              <TrendingDown size={40} />
            </div>
            <h3 className="heading-xl text-accent" style={{ margin: '1rem 0' }}>
              <motion.span whileInView={{ opacity: 1 }} initial={{ opacity: 0 }}>
                <AnimatedCounter end={15} />
              </motion.span>
            </h3>
            <p className="text-lg text-muted">high-performing Junior High School learners began sharply declining academically.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg" style={{ marginBottom: '2.5rem', color: '#fff', fontWeight: '500' }}>
              These students come from broken or impoverished homes and face critical barriers:
            </p>
            
            <div className="grid gap-4">
              {barriers.map((barrier, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                  className="flex items-center gap-6 glass-card"
                  style={{ padding: '1.5rem 2rem', borderRadius: '16px' }}
                >
                  <div className="text-accent">
                    {barrier.icon}
                  </div>
                  <span className="text-lg font-sans" style={{ fontWeight: '500' }}>{barrier.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Challenge;

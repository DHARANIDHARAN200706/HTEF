import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Microscope, Activity, Compass } from 'lucide-react';

const Framework = () => {
  const pillars = [
    {
      icon: <BookOpen size={24} />,
      title: "Discipleship",
      desc: "Moral education and character development to guide students effectively."
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Entrepreneurship",
      desc: "Practical learning that encourages self-reliance, leadership, and innovation."
    },
    {
      icon: <Microscope size={24} />,
      title: "STEAM Education",
      desc: "Science, Technology, Engineering, Arts, and Mathematics."
    },
    {
      icon: <Activity size={24} />,
      title: "Monitoring & Evaluation",
      desc: "Monitoring and evaluation of academic performance."
    },
    {
      icon: <Compass size={24} />,
      title: "Guidance & Counseling",
      desc: "Helping learners overcome challenges and transition successfully into higher education."
    }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-dark)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ marginBottom: '4rem' }}
        >
          <h2 className="heading-md text-accent">Our Mission: 5 Pillar Approach</h2>
        </motion.div>

        {/* Desktop Circular Layout (hidden on mobile) */}
        <div className="framework-circular hidden-mobile" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '600px', position: 'relative', margin: '4rem 0' }}>
          
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              background: 'var(--color-accent)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10,
              boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)'
            }}
          >
            <h3 className="text-primary text-center" style={{ fontWeight: 'bold', fontSize: '1.2rem', lineHeight: '1.2' }}>HTEF<br/>Mission</h3>
          </motion.div>

          {pillars.map((pillar, index) => {
            const angle = (index * (360 / pillars.length)) - 90;
            const radius = 280;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                whileInView={{ opacity: 1, x, y, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + (index * 0.1), type: "spring" }}
                className="glass-card"
                style={{
                  position: 'absolute',
                  width: '320px',
                  padding: '2rem',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  zIndex: 2
                }}
              >
                <div className="icon-wrapper" style={{ width: '60px', height: '60px', marginBottom: '1.5rem' }}>{pillar.icon}</div>
                <h4 style={{ color: '#fff', marginBottom: '0.75rem', fontSize: '1.15rem' }}>{pillar.title}</h4>
                <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>{pillar.desc}</p>
              </motion.div>
            )
          })}
          
          {/* Connecting lines SVG */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
            {pillars.map((_, index) => {
              const angle = (index * (360 / pillars.length)) - 90;
              const x2 = 50 + Math.cos((angle * Math.PI) / 180) * 35;
              const y2 = 50 + Math.sin((angle * Math.PI) / 180) * 35;
              return (
                <motion.line
                  key={index}
                  x1="50%"
                  y1="50%"
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="rgba(212, 175, 55, 0.2)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 1 }}
                />
              )
            })}
          </svg>
        </div>

        {/* Mobile Grid Layout */}
        <div className="framework-grid hidden-desktop grid gap-4">
          {pillars.map((pillar, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: index * 0.1 }}
               className="glass-card flex flex-col items-center text-center"
               style={{ padding: '1.5rem' }}
             >
               <div className="text-accent" style={{ marginBottom: '1rem' }}>{pillar.icon}</div>
               <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{pillar.title}</h4>
               <p className="text-muted" style={{ fontSize: '0.85rem' }}>{pillar.desc}</p>
             </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .hidden-mobile { display: none !important; }
          .hidden-desktop { display: grid !important; }
        }
        @media (min-width: 993px) {
          .hidden-desktop { display: none !important; }
        }
      `}</style>
    </section>
  );
};

export default Framework;

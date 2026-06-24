import React from 'react';
import { motion } from 'framer-motion';
import { Users2, Building2, GitMerge, GraduationCap } from 'lucide-react';

const Assets = () => {
  const assets = [
    {
      icon: <Users2 size={40} />,
      title: "Human Capital",
      desc: "Dedicated Operational Staff • Passionate Volunteers • Professional Educators"
    },
    {
      icon: <Building2 size={40} />,
      title: "Physical Infrastructure",
      desc: "Auditorium Facility • Two Operational Offices"
    },
    {
      icon: <GitMerge size={40} />,
      title: "Structured Workflows",
      desc: "Structured Mentorship Workflows • Proven Discipleship Programs"
    },
    {
      icon: <GraduationCap size={40} />,
      title: "Proven Track Record",
      desc: "Track Record Of Student Success"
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
          <h2 className="heading-md text-accent">Built To Deliver Impact</h2>
        </motion.div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {assets.map((asset, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card text-center flex flex-col items-center"
            >
              <div className="icon-wrapper">
                {asset.icon}
              </div>
              <h3 className="heading-md" style={{ fontSize: '1.75rem', marginBottom: '1rem', color: '#fff' }}>{asset.title}</h3>
              <p className="text-muted text-lg">{asset.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Assets;

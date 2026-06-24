import React from 'react';
import { motion } from 'framer-motion';

const Founder = () => {
  const team = [
    {
      name: "Dacosta Aheto",
      role: "Founder & Visionary",
      image: "/founder.png",
      bio: [
        "Dacosta Aheto is the Founder of Help Them Educational Foundation, based at Medie Presbyterian Basic School 1 in Accra, Ghana. With a strong background in education and community service, he combines his expertise as a teacher, chaplain, and mentor to empower the next generation.",
        "He holds an HND in Statistics and a B.Ed. in Mathematics, which complement his role as an educator and advocate for academic excellence. Beyond the classroom, he serves as a Teacher Chaplain and Sunday School Superintendent at Olive Hill Assemblies of God, Ghana, where he nurtures the spiritual and moral growth of young people.",
        "Driven by a deep passion for discipleship, poverty alleviation, and youth empowerment, Dacosta is dedicated to creating opportunities for brilliant but vulnerable students. Through the Foundation, he champions sponsorship initiatives that support young learners from Junior High School through to Tertiary Education, giving them the chance to break barriers and achieve their full potential.",
        "His vision is to raise a generation of empowered youth who not only excel academically but also contribute positively to society."
      ]
    },
    {
      name: "Makafui Kuffo",
      role: "Co-Founder",
      image: "/Makafui Kuffo.png",
      bio: [
        "Makafui Kuffo is the Co-Founder of Help Them Educational Foundation, an organization committed to eradicating poverty and helping students achieve their career dreams. She believes in the power of education to transform lives and create opportunities for a better future.",
        "With a background as a real estate and housing markets specialist and an MSc in Real Estate from Henley Business School, Makafui uses her experience in research and development to guide the Foundation’s work. She is passionate about supporting brilliant but needy students through sponsorship, mentorship, and career counselling.",
        "At Help Them Educational Foundation, Makafui focuses on helping young people develop creativity, innovation, and entrepreneurship skills through STEAM education, while also encouraging them to be morally upright and responsible citizens."
      ]
    },
    {
      name: "Ernestina Naana Frimpong",
      role: "Guidance and Counselling Coordinator",
      image: "/Ernestina Naana.png",
      bio: [
        "Ernestina Naana Frimpong is an experienced and compassionate educator with decades of teaching experience and a Master’s degree in Counselling Psychology. She is dedicated to supporting the academic, emotional, and personal growth of students while positively impacting her community through her leadership and empathy.",
        "Ernestina is also the Guidance and Counselling Coordinator of Help Them Educational Foundation, where she continues to inspire and mentor young people."
      ]
    }
  ];

  return (
    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      {team.map((member, index) => (
        <div key={index} className="glass-card" style={{ padding: '3rem', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap', textAlign: 'left', flexDirection: index % 2 === 1 ? 'row-reverse' : 'row' }}>
          <motion.div 
            style={{ flex: '1', minWidth: '250px', maxWidth: '350px', margin: '0 auto' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ 
              width: '100%', 
              aspectRatio: '3/4', 
              borderRadius: '1rem', 
              background: 'var(--color-surface)', 
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <img 
                src={member.image} 
                alt={member.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 2 }} 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <p className="text-muted text-sm text-center px-4" style={{ position: 'absolute', zIndex: 1, display: 'none' }}>[Image not found: {member.image}]</p>
              <div style={{ position: 'absolute', width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.05) 100%)', zIndex: 0 }}></div>
            </div>
          </motion.div>
          
          <motion.div 
            style={{ flex: '2', minWidth: '300px' }}
            initial={{ opacity: 0, x: index % 2 === 1 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="heading-md" style={{ marginBottom: '0.25rem', fontSize: '2.5rem' }}>{member.name}</h3>
            <p className="text-accent" style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.875rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
              {member.role}
            </p>
            
            <div className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {member.bio.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};

export default Founder;

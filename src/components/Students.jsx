import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const defaultStudents = [
  { 
    id: 1, 
    name: "Amegago Lawrence", 
    level: "SHS 2 - Electrical Engineering", 
    image: "/Amegago Lawrence.png",
    bio: "Amegago Lawrence is a bright and ambitious student with a passion for technology and a dream of becoming an Electrical Engineer and Inventor. With support from Help Them Educational Foundation, he overcame financial barriers and is now in his second year of Senior High School studying Electrical Engineering. Your support can help him achieve his goals and create innovative solutions that benefit society." 
  },
  { 
    id: 2, 
    name: "Dorothy Akwei", 
    level: "Basic 9", 
    image: "/Dorothy Akwei.png",
    bio: "Dorothy Akwei is a dedicated 15-year-old Basic 9 student with a passion for English and a dream of becoming a nurse. Despite financial challenges, she remains committed to her education and future goals. With support from Help Them Educational Foundation, Dorothy can stay in school, achieve her ambitions, and make a meaningful impact in healthcare." 
  }
];

const Students = () => {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('htef_student_stories');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const currentStudents = parsed.filter(item => item.type === "Current Student");
        if (currentStudents.length > 0) {
          return currentStudents.map(item => ({
            id: item.id,
            name: item.title,
            level: item.subtitle,
            image: item.image,
            bio: item.description
          }));
        }
      } catch (e) {
        console.error(e);
      }
    }
    return defaultStudents;
  });

  useEffect(() => {
    const loadStudents = () => {
      const saved = localStorage.getItem('htef_student_stories');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const currentStudents = parsed.filter(item => item.type === "Current Student");
          if (currentStudents.length > 0) {
            setStudents(currentStudents.map(item => ({
              id: item.id,
              name: item.title,
              level: item.subtitle,
              image: item.image,
              bio: item.description
            })));
          } else {
            setStudents([]);
          }
        } catch (e) {
          console.error(e);
        }
      }
    };
    window.addEventListener('storage', loadStudents);
    window.addEventListener('htef_stories_updated', loadStudents);
    return () => {
      window.removeEventListener('storage', loadStudents);
      window.removeEventListener('htef_stories_updated', loadStudents);
    };
  }, []);

  return (
    <section className="container section-padding" style={{ paddingTop: '0' }}>
      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Meet Our <span className="text-accent">Students</span></h2>
        <p className="text-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Discover the brilliant minds we are supporting. These high-potential learners have overcome significant challenges and are determined to succeed.
        </p>
      </div>

      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        {students.map((student, index) => (
          <motion.div 
            key={student.id}
            className="clean-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div style={{ 
              width: '100%', 
              aspectRatio: '1', 
              borderRadius: '0.75rem', 
              background: 'rgba(255,255,255,0.03)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.05)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <img 
                src={student.image} 
                alt={student.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 2 }} 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <p className="text-muted text-sm text-center px-4" style={{ position: 'absolute', zIndex: 1, display: 'none' }}>[Image missing: {student.image}]</p>
            </div>
            
            <div>
              <h3 className="heading-md" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{student.name}</h3>
              <p className="text-accent text-sm" style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
                {student.level}
              </p>
              <p className="text-muted text-sm" style={{ lineHeight: '1.6' }}>
                {student.bio}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Students;

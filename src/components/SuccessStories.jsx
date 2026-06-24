import React from 'react';
import { motion } from 'framer-motion';

const SuccessStories = () => {
  const stories = [
    {
      name: "Felicia Ayonda",
      role: "Success Story",
      image: "/Felicia Ayonda.png",
      content: "Repeated in school and losing hope, Felicia’s future seemed uncertain—until Help Them Educational Foundation intervened. With caring guidance from Mrs. Ernestina Nana Frimpong, she discovered her talent and rebuilt her confidence. Today, Felicia proudly works as a cook in one of Ghana’s top institutions. Her journey shows how your support can turn discouraged students into thriving success stories."
    },
    {
      name: "Doku Ebenezer",
      role: "Testimony",
      image: "/Doku Ebenezer.png",
      content: "My name is Doku Ebenezer, and I am here today to share my heartfelt testimony about the life-changing impact of Dacosta Aheto’s tutoring. His guidance greatly improved my academic performance, especially in subjects I once found very challenging. Through his support, I gained the confidence and knowledge I needed to successfully adjust to the demands of senior high school. I am deeply grateful to my mentor, Mr. Dacosta Aheto, for his dedication and commitment to my growth. His mentorship is a true example of the meaningful work being done by Help Them Educational Foundation. I encourage everyone to support this foundation so that more young people like me can receive the help they need to pursue their dreams and transform their futures."
    },
    {
      name: "Collins Owusu",
      role: "Testimony",
      image: "/Collins Owusu.png",
      content: "Through the remarkable mentorship of Rev. Madam Ernestina Naana Frimpong, my life has been transformed in ways I could never have imagined. Her guidance helped me develop strong leadership skills and achieve notable milestones, including earning a Diploma Certificate and receiving the Best C.E.O. Award. I am a living testimony of the impact that mentorship and educational support can have on a young person’s future. I therefore appeal to donors, funders, and philanthropists to support the Help Them Educational Foundation. Your contributions will empower the Foundation to continue shaping lives, nurturing young leaders, and transforming the destinies of countless students—just as it did for me."
    }
  ];

  return (
    <section className="container section-padding">
      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Our Impact & <span className="text-accent">Success Stories</span></h2>
        <p className="text-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Real lives transformed through mentorship, support, and the power of education.
        </p>
      </div>

      <div className="grid gap-8">
        {stories.map((story, index) => (
          <motion.div 
            key={index}
            className="glass-card"
            style={{ padding: '3rem', display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap', flexDirection: index % 2 === 1 ? 'row-reverse' : 'row' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div style={{ flex: '1', minWidth: '200px', maxWidth: '250px', margin: '0 auto' }}>
              <div style={{ 
                width: '100%', 
                aspectRatio: '1', 
                borderRadius: '50%', 
                background: 'var(--color-surface)', 
                border: '4px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img 
                  src={story.image} 
                  alt={story.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 2 }} 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <p className="text-muted text-xs text-center px-4" style={{ position: 'absolute', zIndex: 1, display: 'none' }}>[Image missing: {story.image}]</p>
              </div>
            </div>
            
            <div style={{ flex: '2', minWidth: '300px' }}>
              <h3 className="heading-md" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{story.name}</h3>
              <p className="text-accent" style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.875rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
                {story.role}
              </p>
              <div className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.05rem', fontStyle: 'italic' }}>
                "{story.content}"
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;

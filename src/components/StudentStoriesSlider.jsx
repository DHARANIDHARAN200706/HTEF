import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

const defaultItems = [
  {
    id: 1,
    type: "Current Student",
    title: "Amegago Lawrence",
    subtitle: "SHS 2 - Electrical Engineering",
    shortDesc: "Amegago Lawrence is a bright and ambitious student with a passion for technology and a dream of becoming an Electrical Engineer and Inventor.",
    description: "Amegago Lawrence is a bright and ambitious student with a passion for technology and a dream of becoming an Electrical Engineer and Inventor. With support from Help Them Educational Foundation, he overcame financial barriers and is now in his second year of Senior High School studying Electrical Engineering.",
    image: "/Amegago Lawrence.png"
  },
  {
    id: 2,
    type: "Current Student",
    title: "Dorothy Akwei",
    subtitle: "Basic 9",
    shortDesc: "Dorothy Akwei is a dedicated 15-year-old Basic 9 student with a passion for English and a dream of becoming a nurse.",
    description: "Dorothy Akwei is a dedicated 15-year-old Basic 9 student with a passion for English and a dream of becoming a nurse. Despite financial challenges, she remains committed to her education and future goals. With support from Help Them Educational Foundation, Dorothy can stay in school, achieve her ambitions, and make a meaningful impact in healthcare.",
    image: "/Dorothy Akwei.png"
  },
  {
    id: 3,
    type: "Success Story",
    title: "Felicia Ayonda",
    subtitle: "Thriving Professional",
    shortDesc: "Repeated in school and losing hope, Felicia’s future seemed uncertain—until Help Them Educational Foundation intervened.",
    description: "Repeated in school and losing hope, Felicia’s future seemed uncertain—until Help Them Educational Foundation intervened. With caring guidance from Mrs. Ernestina Nana Frimpong, she discovered her talent and rebuilt her confidence. Today, Felicia proudly works as a cook in one of Ghana’s top institutions. Her journey shows how your support can turn discouraged students into thriving success stories.",
    image: "/Felicia Ayonda.png"
  },
  {
    id: 4,
    type: "Testimony",
    title: "Doku Ebenezer",
    subtitle: "Senior High School",
    shortDesc: "My name is Doku Ebenezer, and I am here today to share my heartfelt testimony about the life-changing impact of Dacosta Aheto’s tutoring.",
    description: "My name is Doku Ebenezer, and I am here today to share my heartfelt testimony about the life-changing impact of Dacosta Aheto’s tutoring. His guidance greatly improved my academic performance, especially in subjects I once found very challenging. Through his support, I gained the confidence and knowledge I needed to successfully adjust to the demands of senior high school.",
    image: "/Doku Ebenezer.png"
  },
  {
    id: 5,
    type: "Testimony",
    title: "Collins Owusu",
    subtitle: "Award-winning C.E.O.",
    shortDesc: "Through the remarkable mentorship of Rev. Madam Ernestina Naana Frimpong, my life has been transformed in ways I could never have imagined.",
    description: "Through the remarkable mentorship of Rev. Madam Ernestina Naana Frimpong, my life has been transformed in ways I could never have imagined. Her guidance helped me develop strong leadership skills and achieve notable milestones, including earning a Diploma Certificate and receiving the Best C.E.O. Award. I am a living testimony of the impact that mentorship and educational support can have on a young person’s future.",
    image: "/Collins Owusu.png"
  }
];

const StudentStoriesSlider = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('htef_student_stories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return defaultItems;
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const loadStories = () => {
      let saved = localStorage.getItem('htef_student_stories');
      if (!saved) {
        localStorage.setItem('htef_student_stories', JSON.stringify(defaultItems));
        saved = JSON.stringify(defaultItems);
      }
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading student stories", e);
      }
    };
    
    loadStories();
    window.addEventListener('storage', loadStories);
    window.addEventListener('htef_stories_updated', loadStories);
    return () => {
      window.removeEventListener('storage', loadStories);
      window.removeEventListener('htef_stories_updated', loadStories);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let intervalId;
    if (!showDetails) {
      intervalId = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }, 4000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [showDetails, currentIndex]);

  const nextSlide = () => {
    if(!showDetails) setCurrentIndex((prev) => (prev + 1) % items.length);
  };
  const prevSlide = () => {
    if(!showDetails) setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] } },
    exit: { opacity: 0, y: -40, transition: { duration: 0.3 } }
  };

  if (!items || items.length === 0) {
    return (
      <section style={{ position: 'relative', width: '100%', minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
        <p className="text-muted">No student stories available.</p>
      </section>
    );
  }

  return (
    <section style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '2rem 0', background: 'var(--color-bg)' }}>
      {/* Background ambient light */}
      <motion.div 
        animate={{ opacity: showDetails ? 0.3 : 0.8 }}
        transition={{ duration: 1 }}
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80vw', height: '80vw', background: 'radial-gradient(circle, rgba(62,118,220,0.08) 0%, transparent 60%)', zIndex: 0, pointerEvents: 'none' }}
      />

      <div className="container" ref={containerRef} style={{ position: 'relative', zIndex: 10, height: '700px', width: '100%' }}>
        
        {/* SLIDER VIEW TEXT (LEFT) */}
        <AnimatePresence mode="wait">
          {!showDetails && (
            <motion.div
              key={currentIndex}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
                exit: { transition: { staggerChildren: 0.05 } }
              }}
              style={{ position: 'absolute', left: 0, top: isMobile ? '60%' : '50%', transform: isMobile ? 'none' : 'translateY(-50%)', width: isMobile ? '100%' : '45%', zIndex: 20, textAlign: isMobile ? 'center' : 'left' }}
            >
              <motion.p variants={textVariants} className="text-accent" style={{ textTransform: 'uppercase', letterSpacing: '4px', fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                {items[currentIndex].type}
              </motion.p>
              <motion.h2 variants={textVariants} className="heading-xl" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '0.5rem', lineHeight: '1.05' }}>
                {items[currentIndex].title}
              </motion.h2>
              <motion.p variants={textVariants} style={{ fontSize: '1.25rem', color: '#fff', marginBottom: isMobile ? '1rem' : '2rem', fontWeight: '500', opacity: 0.9 }}>
                {items[currentIndex].subtitle}
              </motion.p>
              {!isMobile && (
                <motion.p variants={textVariants} className="text-muted text-lg" style={{ lineHeight: '1.8', marginBottom: '2.5rem', maxWidth: '90%' }}>
                  {items[currentIndex].shortDesc}
                </motion.p>
              )}
              <motion.div variants={textVariants}>
                <button 
                  className="btn" 
                  style={{ padding: '0.9rem 2.5rem', borderRadius: '30px', boxShadow: '0 10px 20px rgba(62, 118, 220, 0.3)' }} 
                  onClick={() => setShowDetails(true)}
                >
                  See Full Story &rarr;
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DETAILS VIEW TEXT (RIGHT) */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
                exit: { transition: { staggerChildren: 0.05 } }
              }}
              style={{ position: 'absolute', right: 0, top: isMobile ? '45%' : '50%', transform: isMobile ? 'none' : 'translateY(-50%)', width: isMobile ? '100%' : '55%', zIndex: 20, paddingLeft: isMobile ? '0' : '4rem', textAlign: isMobile ? 'center' : 'left' }}
            >
              <motion.div variants={textVariants}>
                <button 
                  onClick={() => setShowDetails(false)}
                  className="text-muted" 
                  style={{ background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '2rem', fontSize: '1rem', transition: '0.3s' }}
                  onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
                  onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                >
                  <ArrowLeft size={18} /> Back to Slider
                </button>
              </motion.div>
              
              <motion.h2 variants={textVariants} className="heading-xl" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '0.5rem', lineHeight: '1.1' }}>
                {items[currentIndex].title}
              </motion.h2>
              <motion.p variants={textVariants} className="text-accent" style={{ fontSize: '1.25rem', marginBottom: '2rem', fontWeight: 'bold' }}>
                {items[currentIndex].subtitle}
              </motion.p>
              
              <motion.div variants={textVariants} style={{ width: '100px', height: '2px', background: 'var(--color-accent)', marginBottom: '1.5rem', margin: isMobile ? '0 auto 1.5rem auto' : '0 0 2rem 0' }}></motion.div>
              
              <motion.p variants={textVariants} className="text-muted text-lg" style={{ lineHeight: '1.9', marginBottom: isMobile ? '1.5rem' : '3rem', fontSize: isMobile ? '0.95rem' : '1.125rem', padding: isMobile ? '0 1rem' : '0' }}>
                {items[currentIndex].description}
              </motion.p>
              
              <motion.div variants={textVariants}>
                <Link to="/donate" className="btn" style={{ padding: '0.8rem 2rem', borderRadius: '30px', display: 'inline-block' }}>Support Their Journey</Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* IMAGES */}
        {items.map((item, index) => {
          let offset = (index - currentIndex + items.length) % items.length;
          if (offset === items.length - 1) offset = -1;

          let left = '50%';
          let top = isMobile ? '30%' : '50%';
          let scale = 1;
          let zIndex = 10 - Math.abs(offset);
          let blur = 0;
          let opacity = 1;
          let rotateY = 0;

          if (showDetails) {
            if (offset === 0) {
              left = isMobile ? '50%' : '0%';
              top = isMobile ? '20%' : '50%';
              scale = isMobile ? 0.6 : 1.15;
              rotateY = 5;
            } else {
              left = '100%';
              opacity = 0;
            }
          } else {
            if (offset === 0) {
              left = '50%';
              top = isMobile ? '30%' : '50%';
              scale = isMobile ? 0.75 : 1.05;
              rotateY = 0;
            } else if (offset === 1) {
              left = '68%'; scale = isMobile ? 0.5 : 0.85; opacity = 0.7; blur = 4; rotateY = -15;
            } else if (offset === 2) {
              left = '82%'; scale = isMobile ? 0.4 : 0.65; opacity = 0.4; blur = 8; rotateY = -25;
            } else if (offset === 3) {
              left = '95%'; scale = isMobile ? 0.3 : 0.45; opacity = 0.15; blur = 12; rotateY = -35;
            } else if (offset === -1) {
              left = '0%'; scale = isMobile ? 0.8 : 1.3; opacity = 0; blur = 0; rotateY = 20;
            } else {
              left = '120%'; scale = 0; opacity = 0;
            }
          }

          return (
            <motion.div
              key={index}
              animate={{ left, top, scale, opacity, filter: `blur(${blur}px)`, zIndex, rotateY }}
              transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
              style={{
                position: 'absolute',
                top: top,
                y: '-50%',
                x: '-50%',
                width: isMobile ? '350px' : '450px',
                height: isMobile ? '450px' : '600px',
                pointerEvents: offset === 0 ? 'auto' : 'none',
                perspective: '1000px',
                transformOrigin: 'center center'
              }}
            >
              <img 
                src={item.image} 
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(-10px 20px 30px rgba(0,0,0,0.4))' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* CONTROLS */}
      <AnimatePresence>
        {!showDetails && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
            className="container" 
            style={{ position: 'absolute', bottom: '3rem', left: '0', right: '0', zIndex: 20, display: 'flex', justifyContent: isMobile ? 'center' : 'flex-start' }}
          >
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={prevSlide}
                style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease', backdropFilter: 'blur(10px)' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextSlide}
                style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease', backdropFilter: 'blur(10px)' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default StudentStoriesSlider;

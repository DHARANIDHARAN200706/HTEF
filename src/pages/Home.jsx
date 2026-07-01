import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, CircleDollarSign, UserSearch, Utensils, ArrowRight } from 'lucide-react';
import ImageSequence from '../components/ImageSequence';
import Vision from '../components/Vision';
import CoreValue from '../components/CoreValue';
import FinalMessage from '../components/FinalMessage';
import StudentStoriesSlider from '../components/StudentStoriesSlider';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Home = () => {
  const { scrollYProgress } = useScroll();
  const [partnerSchool, setPartnerSchool] = useState("Medie Presbyterian Basic School 1");
  const [otherSchoolsText, setOtherSchoolsText] = useState("More to be added");
  const [partnerLocation, setPartnerLocation] = useState("Accra, Ghana, West Africa");

  useEffect(() => {
    const loadSchools = () => {
      let saved = localStorage.getItem('htef_schools');
      if (!saved) {
        const defaultSchools = [
          { id: 1, name: "Medie Presbyterian Basic School 1", location: "Accra, Ghana", status: "Partner" },
          { id: 2, name: "Achimota Primary School", location: "Achimota, Ghana", status: "Pending" },
          { id: 3, name: "Osu Home Junior High", location: "Osu, Ghana", status: "Pending" }
        ];
        localStorage.setItem('htef_schools', JSON.stringify(defaultSchools));
        saved = JSON.stringify(defaultSchools);
      }
      try {
        const schools = JSON.parse(saved);
        const partnerSchools = schools.filter(s => s.status === "Partner");
        
        if (partnerSchools.length > 0) {
          setPartnerSchool(partnerSchools[0].name);
          const other = partnerSchools.slice(1);
          if (other.length > 0) {
            setOtherSchoolsText(other.map(s => s.name).join(", "));
          } else {
            setOtherSchoolsText("More to be added");
          }

          // Get unique locations of all partner schools
          const uniqueLocations = [...new Set(partnerSchools.map(s => s.location).filter(Boolean))];
          if (uniqueLocations.length > 0) {
            setPartnerLocation(uniqueLocations.join(", "));
          } else {
            setPartnerLocation("Accra, Ghana, West Africa");
          }
        } else {
          setPartnerSchool("None");
          setOtherSchoolsText("More to be added");
          setPartnerLocation("Accra, Ghana, West Africa");
        }
      } catch (e) {
        console.error("Error parsing schools", e);
      }
    };

    loadSchools();

    window.addEventListener('storage', loadSchools);
    window.addEventListener('htef_schools_updated', loadSchools);

    return () => {
      window.removeEventListener('storage', loadSchools);
      window.removeEventListener('htef_schools_updated', loadSchools);
    };
  }, []);
  
  // Parallax transforms for various elements
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ['0%', '150px']);
  const floatY1 = useTransform(scrollYProgress, [0, 1], ['0px', '600px']);
  const floatY2 = useTransform(scrollYProgress, [0, 1], ['0px', '-400px']);
  const floatY3 = useTransform(scrollYProgress, [0, 1], ['0px', '800px']);

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Global Parallax Background Orbs */}
      <motion.div 
        style={{ 
          position: 'fixed', top: '-10%', left: '-10%', 
          width: '60vw', height: '60vw', 
          background: 'radial-gradient(circle, rgba(62,118,220,0.06) 0%, transparent 60%)', 
          y: floatY1, zIndex: -2, pointerEvents: 'none'
        }} 
      />
      <motion.div 
        style={{ 
          position: 'fixed', top: '30%', right: '-15%', 
          width: '70vw', height: '70vw', 
          background: 'radial-gradient(circle, rgba(200,62,220,0.04) 0%, transparent 60%)', 
          y: floatY2, zIndex: -2, pointerEvents: 'none'
        }} 
      />
      <motion.div 
        style={{ 
          position: 'fixed', bottom: '-20%', left: '20%', 
          width: '50vw', height: '50vw', 
          background: 'radial-gradient(circle, rgba(62,220,180,0.03) 0%, transparent 60%)', 
          y: floatY3, zIndex: -2, pointerEvents: 'none'
        }} 
      />

      {/* Hero Section */}
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
        <motion.div className="hide-on-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '120%', zIndex: -1, y: heroBgY }}>
          <ImageSequence 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover'
            }} 
          />
        </motion.div>
        
        <section className="container flex items-center justify-between" style={{ minHeight: '80vh', paddingTop: '4rem' }}>
          <motion.div 
            style={{ flex: 1, paddingRight: '4rem', y: heroTextY }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h1 className="heading-xl">
              <motion.div variants={itemVariants}>
                Welcome To <span className="text-accent">Help Them</span>
              </motion.div>
              <motion.div variants={itemVariants}>
                Educational Foundation
              </motion.div>
            </h1>
            <motion.div variants={itemVariants} style={{ marginTop: '2rem' }}>
              <Link to="/donate" className="btn">Support Their Future</Link>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="hide-on-mobile"
            style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', y: heroTextY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img src="/hero_shape.png" alt="Abstract 3D Shape" className="shape-img" />
          </motion.div>
        </section>
      </div>

      {/* Notification Banner */}
      <section className="container" style={{ position: 'relative', zIndex: 10, marginTop: '2rem', marginBottom: '4rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card" 
          style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(10px)', border: '1px solid rgba(0, 0, 0, 0.05)', borderRadius: '16px', borderLeft: '4px solid var(--color-accent)' }}
        >
          <div className="responsive-banner" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ flexShrink: 0, width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(62, 118, 220, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            </div>
            <p className="text-lg" style={{ color: 'var(--color-text)', margin: 0, fontWeight: '500', lineHeight: '1.6' }}>
              A faith based registered (CG009050225) Non-Government Organisation based in Ghana West Africa. We are committed to supporting brilliant, talented, and vulnerable students from poor backgrounds to achieve their educational and career dreams.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Organization Info Bar */}
      <section className="container" style={{ position: 'relative', zIndex: 10, marginBottom: '6rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass-card flex justify-between items-center responsive-banner" 
          style={{ padding: '2rem', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', flexWrap: 'wrap', gap: '2rem' }}
        >
          <div>
            <p className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.25rem' }}>Organization</p>
            <p style={{ fontWeight: '600', color: 'var(--color-text)' }}>Help Them Educational Foundation (HTEF)</p>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.25rem' }}>Registration No</p>
            <p style={{ fontWeight: '600', color: 'var(--color-text)' }}>CG009050225</p>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.25rem' }}>Partner School</p>
            <p style={{ fontWeight: '600', color: 'var(--color-text)' }}>{partnerSchool}</p>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.25rem' }}>Other Schools</p>
            <p style={{ fontWeight: '600', color: 'var(--color-text)' }}>{otherSchoolsText}</p>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.25rem' }}>Location</p>
            <p style={{ fontWeight: '600', color: 'var(--color-text)' }}>{partnerLocation}</p>
          </div>
        </motion.div>
      </section>

      {/* Cloud Section - The Challenge */}
      <section className="container section-padding text-center">
        <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Talent Should Never Be Limited By Circumstance</h2>
        <div className="text-lg" style={{ maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--color-accent)' }}>15 High-Potential Learners Identified</p>
          <p className="text-muted">8 Junior High Students &nbsp;&bull;&nbsp; 5 Senior High Students</p>
        </div>
        
        <div className="challenge-container">
          <div className="challenge-col">
            <motion.div whileHover={{ scale: 1.05 }} className="clean-card text-center">
              <div className="challenge-card-icon" style={{ background: 'rgba(255, 107, 107, 0.1)', color: '#FF6B6B' }}>
                <Utensils size={28} />
              </div>
              <h3 className="heading-md" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Severe Hunger</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Many students struggle with basic needs.</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="clean-card text-center">
              <div className="challenge-card-icon" style={{ background: 'rgba(62, 118, 220, 0.1)', color: '#3E76DC' }}>
                <UserSearch size={28} />
              </div>
              <h3 className="heading-md" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Limited Guidance</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Lack of mentorship holds their potential back.</p>
            </motion.div>
          </div>
          
          <div className="challenge-image-col hide-on-mobile">
            <motion.div className="shape-img" style={{ y: useTransform(scrollYProgress, [0, 1], ['0px', '200px']) }}>
              <ImageSequence 
                folder="Comp 5" 
                prefix="Comp 5" 
                frameCount={110} 
                style={{ width: '100%', transform: 'scale(1.7)', transformOrigin: 'center' }} 
              />
            </motion.div>
          </div>

          <div className="challenge-col">
            <motion.div whileHover={{ scale: 1.05 }} className="clean-card text-center">
              <div className="challenge-card-icon" style={{ background: 'rgba(62, 220, 180, 0.1)', color: '#3EDCB4' }}>
                <BookOpen size={28} />
              </div>
              <h3 className="heading-md" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Lack Of Educational Resources</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Insufficient learning materials and support.</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="clean-card text-center">
              <div className="challenge-card-icon" style={{ background: 'rgba(255, 142, 83, 0.1)', color: '#FF8E53' }}>
                <CircleDollarSign size={28} />
              </div>
              <h3 className="heading-md" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Financial Hardship</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Poverty makes education a daily challenge.</p>
            </motion.div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Link to="/donate" className="btn" style={{ padding: '1rem 3rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Be The Difference Today <ArrowRight size={20} />
          </Link>
          <p className="text-muted" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>Together, we can change their story.</p>
        </div>
      </section>

      <StudentStoriesSlider />
      <Vision />
      <CoreValue />
      <FinalMessage />
    </div>
  );
};

export default Home;

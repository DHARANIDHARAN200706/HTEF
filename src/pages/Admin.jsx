import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { School, Plus, Trash2, Edit2, Search, Building2, MapPin, X, Lock, LogIn, LogOut, Users } from 'lucide-react';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('htef_admin_auth') === 'true';
  });
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [schools, setSchools] = useState(() => {
    const saved = localStorage.getItem('htef_schools');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: 1, name: "Medie Presbyterian Basic School 1", location: "Accra, Ghana", status: "Partner" },
      { id: 2, name: "Achimota Primary School", location: "Achimota, Ghana", status: "Pending" },
      { id: 3, name: "Osu Home Junior High", location: "Osu, Ghana", status: "Pending" }
    ];
  });

  const [stories, setStories] = useState(() => {
    const saved = localStorage.getItem('htef_student_stories');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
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
  });

  const [activeTab, setActiveTab] = useState("schools"); // "schools" or "stories"
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState(null);
  const [editingStory, setEditingStory] = useState(null);
  
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    status: "Pending"
  });

  const [storyFormData, setStoryFormData] = useState({
    type: "Current Student",
    title: "",
    subtitle: "",
    shortDesc: "",
    description: "",
    image: ""
  });

  useEffect(() => {
    localStorage.setItem('htef_schools', JSON.stringify(schools));
    window.dispatchEvent(new Event('htef_schools_updated'));
  }, [schools]);

  useEffect(() => {
    localStorage.setItem('htef_student_stories', JSON.stringify(stories));
    window.dispatchEvent(new Event('htef_stories_updated'));
  }, [stories]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "admin123") {
      setIsAuthenticated(true);
      sessionStorage.setItem('htef_admin_auth', 'true');
      setLoginError("");
    } else {
      setLoginError("Incorrect password.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('htef_admin_auth');
    setPassword("");
  };

  const filteredSchools = schools.filter(school => 
    school.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    school.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredStories = stories.filter(story => 
    story.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    story.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
    story.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this school?")) {
      setSchools(schools.filter(s => s.id !== id));
    }
  };

  const handleStoryDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this story?")) {
      setStories(stories.filter(s => s.id !== id));
    }
  };

  const openAddModal = () => {
    if (activeTab === "schools") {
      setEditingSchool(null);
      setFormData({ name: "", location: "", status: "Pending" });
    } else {
      setEditingStory(null);
      setStoryFormData({
        type: "Current Student",
        title: "",
        subtitle: "",
        shortDesc: "",
        description: "",
        image: ""
      });
    }
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    if (activeTab === "schools") {
      setEditingSchool(item);
      setFormData({ name: item.name, location: item.location, status: item.status });
    } else {
      setEditingStory(item);
      setStoryFormData({
        type: item.type,
        title: item.title,
        subtitle: item.subtitle,
        shortDesc: item.shortDesc,
        description: item.description,
        image: item.image || ""
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "schools") {
      if (!formData.name || !formData.location) return;

      if (editingSchool) {
        setSchools(schools.map(s => 
          s.id === editingSchool.id ? { ...s, ...formData } : s
        ));
      } else {
        const newId = schools.length > 0 ? Math.max(...schools.map(s => s.id)) + 1 : 1;
        setSchools([...schools, { id: newId, ...formData }]);
      }
    } else {
      if (!storyFormData.title || !storyFormData.subtitle || !storyFormData.shortDesc || !storyFormData.description) return;
      
      let imgUrl = storyFormData.image.trim();
      if (!imgUrl) {
        imgUrl = "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400";
      }

      if (editingStory) {
        setStories(stories.map(s => 
          s.id === editingStory.id ? { ...s, ...storyFormData, image: imgUrl } : s
        ));
      } else {
        const newId = stories.length > 0 ? Math.max(...stories.map(s => s.id)) + 1 : 1;
        setStories([...stories, { id: newId, ...storyFormData, image: imgUrl }]);
      }
    }
    setIsModalOpen(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="container section-padding" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="clean-card"
          style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}
        >
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--color-accent-light)', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <Lock size={30} />
          </div>
          <h2 className="heading-md" style={{ marginBottom: '0.5rem' }}>Admin Access</h2>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>Please enter the admin password to access the dashboard.</p>
          
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem' }}
                autoFocus
              />
            </div>
            {loginError && <p style={{ color: '#EF4444', fontSize: '0.85rem', margin: 0, textAlign: 'left' }}>{loginError}</p>}
            <button type="submit" className="btn" style={{ width: '100%', marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
              <LogIn size={18} /> Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container section-padding" style={{ minHeight: '80vh', position: 'relative' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="heading-lg" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {activeTab === 'schools' ? (
                <>
                  <School size={40} className="text-accent" />
                  School Management
                </>
              ) : (
                <>
                  <Users size={40} className="text-accent" />
                  Success Stories
                </>
              )}
            </h1>
            <p className="text-lg">
              {activeTab === 'schools' 
                ? "Manage partner schools and new additions to the foundation."
                : "Manage students, testimonies, and success stories featured on the homepage."}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-outline" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
              <LogOut size={18} /> Logout
            </button>
            <button className="btn" onClick={openAddModal} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Plus size={18} /> {activeTab === 'schools' ? 'Add New School' : 'Add Story'}
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '1rem' }}>
          <button 
            onClick={() => { setActiveTab("schools"); setSearchQuery(""); }}
            style={{
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'schools' ? 'var(--color-accent-gradient)' : 'transparent',
              color: activeTab === 'schools' ? '#fff' : 'var(--color-text-muted)',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: '0.3s'
            }}
          >
            <School size={18} /> Schools
          </button>
          <button 
            onClick={() => { setActiveTab("stories"); setSearchQuery(""); }}
            style={{
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'stories' ? 'var(--color-accent-gradient)' : 'transparent',
              color: activeTab === 'stories' ? '#fff' : 'var(--color-text-muted)',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: '0.3s'
            }}
          >
            <Users size={18} /> Success Stories
          </button>
        </div>

        <div className="glass-card" style={{ padding: '2rem', background: 'rgba(255, 255, 255, 0.4)', backdropFilter: 'blur(16px)', border: '1px solid rgba(0, 0, 0, 0.05)', borderRadius: '24px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="heading-md" style={{ margin: 0, fontSize: '1.5rem' }}>
              {activeTab === 'schools' ? 'Registered Schools' : 'Student & Success Stories'}
            </h2>
            
            <div style={{ position: 'relative', width: '300px', maxWidth: '100%' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input 
                type="text" 
                placeholder={activeTab === 'schools' ? "Search schools..." : "Search stories..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ 
                  width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', 
                  borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', 
                  outline: 'none', background: '#fff', fontSize: '0.95rem'
                }} 
              />
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            {activeTab === 'schools' ? (
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.8rem' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>School Name</th>
                    <th style={{ textAlign: 'left', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Location</th>
                    <th style={{ textAlign: 'left', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Status</th>
                    <th style={{ textAlign: 'right', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filteredSchools.map((school, index) => (
                      <motion.tr 
                        key={school.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: index * 0.05 }}
                        style={{ background: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}
                      >
                        <td style={{ padding: '1rem', borderRadius: '12px 0 0 12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(62, 118, 220, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3E76DC' }}>
                              <Building2 size={20} />
                            </div>
                            <span style={{ fontWeight: '600' }}>{school.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                            <MapPin size={16} />
                            <span style={{ fontSize: '0.95rem' }}>{school.location}</span>
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ 
                            padding: '0.4rem 0.8rem', 
                            borderRadius: '20px', 
                            fontSize: '0.8rem', 
                            fontWeight: '600',
                            background: school.status === 'Partner' ? 'rgba(62, 220, 180, 0.15)' : 'rgba(255, 142, 83, 0.15)',
                            color: school.status === 'Partner' ? '#2DA886' : '#E66F31'
                          }}>
                            {school.status}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', borderRadius: '0 12px 12px 0', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => openEditModal(school)} style={{ border: 'none', background: 'rgba(62, 118, 220, 0.1)', color: '#3E76DC', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }}>
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => handleDelete(school.id)} style={{ border: 'none', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.8rem' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Name</th>
                    <th style={{ textAlign: 'left', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Subtitle / Role</th>
                    <th style={{ textAlign: 'left', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Type</th>
                    <th style={{ textAlign: 'right', padding: '0 1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filteredStories.map((story, index) => (
                      <motion.tr 
                        key={story.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: index * 0.05 }}
                        style={{ background: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}
                      >
                        <td style={{ padding: '1rem', borderRadius: '12px 0 0 12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <img 
                              src={story.image} 
                              alt={story.title} 
                              style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover', background: '#f5f5f5' }}
                              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400"; }}
                            />
                            <span style={{ fontWeight: '600' }}>{story.title}</span>
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>{story.subtitle}</span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ 
                            padding: '0.4rem 0.8rem', 
                            borderRadius: '20px', 
                            fontSize: '0.8rem', 
                            fontWeight: '600',
                            background: story.type === 'Success Story' ? 'rgba(62, 220, 180, 0.15)' : 'rgba(37, 99, 235, 0.15)',
                            color: story.type === 'Success Story' ? '#2DA886' : '#2563EB'
                          }}>
                            {story.type}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', borderRadius: '0 12px 12px 0', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => openEditModal(story)} style={{ border: 'none', background: 'rgba(62, 118, 220, 0.1)', color: '#3E76DC', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }}>
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => handleStoryDelete(story.id)} style={{ border: 'none', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            )}
          </div>
          
          {((activeTab === 'schools' && filteredSchools.length === 0) || 
            (activeTab === 'stories' && filteredStories.length === 0)) && (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
              No items found matching your search.
            </div>
          )}
        </div>
      </motion.div>

      {/* Modal for Add/Edit */}
      <AnimatePresence>
        {isModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              style={{ background: '#fff', padding: '2.5rem', borderRadius: '24px', width: '100%', maxWidth: activeTab === 'schools' ? '500px' : '650px', position: 'relative', zIndex: 101, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
              >
                <X size={24} />
              </button>

              {activeTab === 'schools' ? (
                <>
                  <h3 className="heading-md" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>
                    {editingSchool ? 'Edit School' : 'Add New School'}
                  </h3>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>School Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem' }}
                      />
                    </div>
                    
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Location</label>
                      <input 
                        type="text" 
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem' }}
                      />
                    </div>
                    
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Status</label>
                      <select 
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem', background: '#fff' }}
                      >
                        <option value="Partner">Partner</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', background: 'transparent', fontWeight: '600', cursor: 'pointer' }}>
                        Cancel
                      </button>
                      <button type="submit" className="btn" style={{ flex: 1 }}>
                        {editingSchool ? 'Save Changes' : 'Add School'}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <h3 className="heading-md" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>
                    {editingStory ? 'Edit Story' : 'Add New Story'}
                  </h3>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxHeight: '70vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Story Type</label>
                        <select 
                          value={storyFormData.type}
                          onChange={(e) => setStoryFormData({...storyFormData, type: e.target.value})}
                          style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem', background: '#fff' }}
                        >
                          <option value="Current Student">Current Student</option>
                          <option value="Success Story">Success Story</option>
                          <option value="Testimony">Testimony</option>
                        </select>
                      </div>
                      
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                        <input 
                          type="text" 
                          required
                          value={storyFormData.title}
                          onChange={(e) => setStoryFormData({...storyFormData, title: e.target.value})}
                          placeholder="e.g. Amegago Lawrence"
                          style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem' }}
                        />
                      </div>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Subtitle / Role</label>
                        <input 
                          type="text" 
                          required
                          value={storyFormData.subtitle}
                          onChange={(e) => setStoryFormData({...storyFormData, subtitle: e.target.value})}
                          placeholder="e.g. SHS 2 - Electrical Engineering"
                          style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Image Path / URL</label>
                        <input 
                          type="text" 
                          value={storyFormData.image}
                          onChange={(e) => setStoryFormData({...storyFormData, image: e.target.value})}
                          placeholder="e.g. /Amegago Lawrence.png"
                          style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem' }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Short Summary (Slider View)</label>
                      <textarea 
                        required
                        rows="2"
                        value={storyFormData.shortDesc}
                        onChange={(e) => setStoryFormData({...storyFormData, shortDesc: e.target.value})}
                        placeholder="A brief 1-2 sentence hook..."
                        style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Description (Detailed Modal View)</label>
                      <textarea 
                        required
                        rows="4"
                        value={storyFormData.description}
                        onChange={(e) => setStoryFormData({...storyFormData, description: e.target.value})}
                        placeholder="The detailed story of how the foundation supported them..."
                        style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical' }}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', background: 'transparent', fontWeight: '600', cursor: 'pointer' }}>
                        Cancel
                      </button>
                      <button type="submit" className="btn" style={{ flex: 1 }}>
                        {editingStory ? 'Save Changes' : 'Add Story'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;

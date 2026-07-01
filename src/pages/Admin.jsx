import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { School, Plus, Trash2, Edit2, Search, Building2, MapPin, X, Lock, LogIn, LogOut } from 'lucide-react';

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

  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState(null);
  
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    status: "Pending"
  });

  useEffect(() => {
    localStorage.setItem('htef_schools', JSON.stringify(schools));
    window.dispatchEvent(new Event('htef_schools_updated'));
  }, [schools]);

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

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this school?")) {
      setSchools(schools.filter(s => s.id !== id));
    }
  };

  const openAddModal = () => {
    setEditingSchool(null);
    setFormData({ name: "", location: "", status: "Pending" });
    setIsModalOpen(true);
  };

  const openEditModal = (school) => {
    setEditingSchool(school);
    setFormData({ name: school.name, location: school.location, status: school.status });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location) return;

    if (editingSchool) {
      setSchools(schools.map(s => 
        s.id === editingSchool.id ? { ...s, ...formData } : s
      ));
    } else {
      const newId = schools.length > 0 ? Math.max(...schools.map(s => s.id)) + 1 : 1;
      setSchools([...schools, { id: newId, ...formData }]);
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
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255, 107, 107, 0.1)', color: '#FF6B6B', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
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
            {loginError && <p style={{ color: '#FF6B6B', fontSize: '0.85rem', margin: 0, textAlign: 'left' }}>{loginError}</p>}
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
              <School size={40} className="text-accent" />
              School Management
            </h1>
            <p className="text-lg">Manage partner schools and new additions to the foundation.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-outline" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
              <LogOut size={18} /> Logout
            </button>
            <button className="btn" onClick={openAddModal} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Plus size={18} /> Add New School
            </button>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '2rem', background: 'rgba(255, 255, 255, 0.4)', backdropFilter: 'blur(16px)', border: '1px solid rgba(0, 0, 0, 0.05)', borderRadius: '24px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="heading-md" style={{ margin: 0, fontSize: '1.5rem' }}>Registered Schools</h2>
            
            <div style={{ position: 'relative', width: '300px', maxWidth: '100%' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search schools..." 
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
                          <button onClick={() => handleDelete(school.id)} style={{ border: 'none', background: 'rgba(255, 107, 107, 0.1)', color: '#FF6B6B', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          
          {filteredSchools.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
              No schools found matching your search.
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
              style={{ background: '#fff', padding: '2.5rem', borderRadius: '24px', width: '100%', maxWidth: '500px', position: 'relative', zIndex: 101, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
              >
                <X size={24} />
              </button>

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
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;

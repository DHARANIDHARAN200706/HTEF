import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div style={{ width: '24px', height: '24px', background: 'var(--color-primary)', borderRadius: '50%' }}></div>
          <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--color-primary)' }}>HTEF</span>
        </div>
        <Link to="/donate" className="btn" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Donate Now</Link>
      </div>
      
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/features" className="nav-link">Features</Link>
        <Link to="/funding" className="nav-link">Funding Request</Link>
      </div>
      
      <div className="flex items-center gap-4">
      </div>
    </nav>
  );
};

export default Navbar;

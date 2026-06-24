import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="flex items-center gap-2">
        <div style={{ width: '24px', height: '24px', background: 'var(--color-primary)', borderRadius: '50%' }}></div>
        <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--color-primary)' }}>HTEF</span>
      </div>
      
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/features" className="nav-link">Features</Link>
        <Link to="/funding" className="nav-link">Funding Request</Link>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="btn btn-outline" style={{ padding: '0.6rem 1.5rem' }}>Login</button>
        <Link to="/donate" className="btn" style={{ padding: '0.6rem 1.5rem' }}>Donate Now</Link>
      </div>
    </nav>
  );
};

export default Navbar;

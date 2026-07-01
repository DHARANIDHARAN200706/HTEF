import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="container footer">
      <div className="footer-grid">
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Ready to get started?</h4>
          <Link to="/donate" className="btn btn-outline" style={{ display: 'inline-block' }}>Support Us →</Link>
        </div>
        <div>
          <h5 style={{ marginBottom: '1rem', color: '#000' }}>Organization</h5>
          <div className="flex flex-col gap-2">
            <a href="#" className="nav-link">Our Story</a>
            <a href="#" className="nav-link">Impact</a>
            <a href="#" className="nav-link">Vision</a>
          </div>
        </div>
        <div>
          <h5 style={{ marginBottom: '1rem', color: '#000' }}>Legal</h5>
          <div className="flex flex-col gap-2">
            <a href="#" className="nav-link">Terms & Conditions</a>
            <a href="#" className="nav-link">Privacy Policy</a>
            <a href="#" className="nav-link">Registration Info</a>
          </div>
        </div>
        <div>
          <h5 style={{ marginBottom: '1rem', color: '#000' }}>Contact Info</h5>
          <div className="flex flex-col gap-2">
            <p className="nav-link" style={{ margin: 0 }}>Founder: Dacosta Aheto</p>
            <a href="mailto:helpthemedufoundation2025@gmail.com" className="nav-link">helpthemedufoundation2025@gmail.com</a>
            <p className="nav-link" style={{ margin: 0 }}>WhatsApp: +233 544 382778 and Call 📞 +233 243 298208</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between" style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <p className="nav-link" style={{ fontSize: '0.8rem' }}>© 2026 Help Them Educational Foundation. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

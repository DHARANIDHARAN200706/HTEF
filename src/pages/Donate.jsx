import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, CheckCircle } from 'lucide-react';

const Donate = () => {
  const [formData, setFormData] = useState({
    name: '',
    contactNo: '',
    email: '',
    amount: '',
    state: '',
    city: '',
    address: ''
  });
  
  const [status, setStatus] = useState(''); // '', 'submitting', 'success', 'error'

  // IMPORTANT: Replace this with your actual Google Apps Script Web App URL
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxYPE5iWNBVfQ49d1VrJrnc0lLPzdtHU_ih6vDkWf4zfmB9lYkBMTvYzyJo4ME8zvyoaQ/exec';

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    // The form will submit natively to the iframe. 
    // We just show the success message immediately after they click submit.
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setSubmitted(true);
      
      // Format the WhatsApp message with the form details
      const adminPhoneNumber = "233544382778"; // IMPORTANT: Replace with the actual WhatsApp number (include country code, no +)
      const message = `Hello! I have just submitted a donation form on your website. Here are my details:
      
Name: ${formData.name}
Contact No: ${formData.contactNo}
Email: ${formData.email}
Amount: ${formData.amount}
Location: ${formData.city}, ${formData.state}

Please let me know the next steps for completing this donation.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${adminPhoneNumber}?text=${encodedMessage}`;
      
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');

    }, 1000);
  };

  return (
    <section className="section-padding">
      <div className="container" style={{ maxWidth: '800px' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="clean-card"
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <Heart size={48} color="var(--color-accent)" style={{ margin: '0 auto 1rem auto' }} />
            <h1 className="heading-lg">Donate Now</h1>
            <p className="text-lg">Your support helps us make a real impact.</p>
          </div>

          <iframe name="hidden_iframe" id="hidden_iframe" style={{ display: 'none' }}></iframe>

          {status === 'success' ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{ textAlign: 'center', padding: '3rem 0' }}
            >
              <CheckCircle size={64} color="#4CAF50" style={{ margin: '0 auto 1rem auto' }} />
              <h2 className="heading-md">Thank You!</h2>
              <p className="text-lg">Your donation details have been recorded successfully.</p>
              <button 
                className="btn" 
                style={{ marginTop: '2rem' }}
                onClick={() => {
                  setStatus('');
                  setFormData({name: '', contactNo: '', email: '', amount: '', state: '', city: '', address: ''});
                }}
              >
                Make Another Donation
              </button>
            </motion.div>
          ) : (
            <form 
              action={SCRIPT_URL} 
              method="POST" 
              target="hidden_iframe" 
              onSubmit={handleSubmit}
              className="donate-form"
            >
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Contact No *</label>
                  <input required type="tel" name="contactNo" value={formData.contactNo} onChange={handleChange} placeholder="+1 234 567 890" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email ID *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Donation Amount *</label>
                  <input required type="number" name="amount" value={formData.amount} onChange={handleChange} placeholder="Enter amount" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>State *</label>
                  <input required type="text" name="state" value={formData.state} onChange={handleChange} placeholder="Your State" />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <input required type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Your City" />
                </div>
              </div>

              <div className="form-group">
                <label>Address *</label>
                <textarea required name="address" value={formData.address} onChange={handleChange} placeholder="Full address details" rows="4"></textarea>
              </div>

              {status === 'error' && (
                <p style={{ color: '#EF4444', textAlign: 'center', fontWeight: '500' }}>There was an error submitting your form. Please try again.</p>
              )}

              <button 
                type="submit" 
                className="btn" 
                style={{ width: '100%', padding: '1rem', marginTop: '1rem', fontSize: '1.1rem' }}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Processing...' : 'Submit Details'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Donate;

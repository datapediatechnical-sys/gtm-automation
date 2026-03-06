import React, { useEffect } from 'react';
import './index.css';
import logoUrl from './assets/datapedialabs-logo.png';

function App() {
  useEffect(() => {
    // Simple reveal animation for elements
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-container">
      <nav className="navbar">
        <img src={logoUrl} alt="Datapedia Labs Logo" className="nav-logo-img" />
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="badge">GTM Automation</div>
          <h1 className="reveal">Scale Your <span className="highlight">Go-To-Market</span> Motions on Autopilot</h1>
          <p className="hero-sub reveal">
            Supercharge your pipeline, automate outreach, and close deals faster with our advanced B2B sales automation engine.
          </p>
        </div>
      </section>

      <section className="contact-lower-section">
        <div className="contact-lower-container">
          <div className="contact-list-item">
            <div className="icon-circle bg-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
            </div>
            <div className="contact-text">
              D-6/1, Pocket D, Okhla Phase II, Okhla Industrial Estate, New Delhi, Delhi 110020
            </div>
          </div>

          <div onClick={() => window.open('https://wa.me/918168919282', '_blank', 'noreferrer')} className="contact-list-item" style={{ cursor: 'pointer' }}>
            <div className="icon-circle bg-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </div>
            <div className="contact-text">+91 8168919282</div>
          </div>

          <div onClick={() => window.open('https://linkedin.com/company/ahuja-associates-hsaa', '_blank', 'noreferrer')} className="contact-list-item" style={{ cursor: 'pointer' }}>
            <div className="icon-circle bg-red">
              <b style={{ fontFamily: 'Arial, sans-serif', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>in</b>
            </div>
            <div className="contact-text">linkedin.com/company/ahuja-associates-hsaa</div>
          </div>

          <div onClick={() => window.location.href = 'mailto:shubhangi@datapedialabs.info'} className="contact-list-item" style={{ cursor: 'pointer' }}>
            <div className="icon-circle bg-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <div className="contact-text">shubhangi@datapedialabs.info</div>
          </div>

          <div className="sparkle-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z"></path></svg>
          </div>
        </div>
      </section>

      <section className="contact-new-section">
        <div className="contact-new-container">

          {/* Action Buttons */}
          <div className="contact-row row-3-cols">
            <a href="tel:+918168919282" className="btn-new btn-red">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              Calls
            </a>
            <a href="https://wa.me/918168919282" className="btn-new btn-red" target="_blank" rel="noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              WhatsApp
            </a>
            <a href="mailto:shubhangi@datapedialabs.info" className="btn-new btn-red">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              Email
            </a>
          </div>

          <div className="contact-row row-3-cols">
            <a href="https://maps.google.com/?q=D-6/1,+Pocket+D,+Okhla+Phase+II,+New+Delhi,+Delhi+110020" className="btn-new btn-red" target="_blank" rel="noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Direction
            </a>
            <a href="https://gohypemedia.com" className="btn-new btn-red" target="_blank" rel="noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              Website
            </a>
            <a href="sms:+918168919282" className="btn-new btn-red">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              Message
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}

export default App;

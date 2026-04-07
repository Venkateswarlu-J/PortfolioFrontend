import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-jv">JV</span>
              <span className="brand-portfolio">Portfolio</span>
            </div>
            <p>Building digital experiences with passion and precision.</p>
          </div>

          <div className="footer-links-col">
            <h4>Navigate</h4>
            <ul>
              {['home','about','projects','certificates','feedback'].map(id => (
                <li key={id}>
                  <button onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}>
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:venkateshjavvaji121@gmail.com">Email Me</a></li>
              <li><a href="https://linkedin.com/venkateswarlu-javvaji" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://github.com/Venkateswarlu-j" target="_blank" rel="noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-divider" />
        <div className="footer-copy">
          <p>
            © {year} <span className="gold">Javvaji Venkateswarlu</span>. All rights reserved.
          </p>
          <p className="footer-sub">
            Designed & Developed by Venkateswarlu · JVPortfolio
          </p>
        </div>
      </div>
    </footer>
  );
}

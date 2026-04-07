import React, { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const letters = titleRef.current?.querySelectorAll('.letter');
    letters?.forEach((el, i) => {
      el.style.animationDelay = `${i * 0.07}s`;
    });
  }, []);

  const name = "Venkateswarlu";

  return (
    <div className="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-grid" />
      </div>

      <div className="container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, World. I am</p>

          <h1 className="hero-name" ref={titleRef}>
            {name.split('').map((letter, i) => (
              <span key={i} className="letter">{letter}</span>
            ))}
          </h1>

          <div className="hero-role">
            <span className="role-badge">Full Stack Developer</span>
          </div>

          <blockquote className="hero-quote">
            <span className="quote-mark">"</span>
            Every line of code I write is a step toward building tomorrow's solutions—
            with precision, passion, and purpose.
            <span className="quote-mark">"</span>
          </blockquote>

          <div className="hero-actions">
            <a
              href="/Venkatesh_SDE.pdf"
              download="Venkatesh_resume.pdf"
              className="btn-download"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>

            <button
              className="btn-contact"
              onClick={() => document.getElementById('feedback').scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </button>
          </div>

          <div className="hero-scroll-hint">
            <span>Scroll to explore</span>
            <div className="scroll-line" />
          </div>
        </div>
      </div>
    </div>
  );
}

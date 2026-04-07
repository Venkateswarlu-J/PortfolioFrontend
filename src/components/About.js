import React from 'react';
import './About.css';

const skills = ['Java','C', 'Spring Boot','Cloud Foundations', 'Reactjs', 'MySQL', 'REST APIs', 'Git', 'HTML/CSS', 'JavaScript'];

const timeline = [
  { year: '2021', title: 'Started Diploma', desc: 'Computer Science & Engineering' },
  { year: '2023', title: 'First Internship', desc: 'Quality Analyst Intern' },
  { year: '2024', title: 'Started B.Tech', desc: 'Computer Science & Engineering' },
  { year: '2025', title: 'Internship', desc: 'Web development Intern' },
  { year: '2023', title: 'Full Stack Projects', desc: 'Built 5+ full stack applications' },
  { year: '2027', title: 'Graduated', desc: 'B.Tech CSE with Distinction' },
];

export default function About() {
  return (
    <div className="about">
      <div className="container">
        <p className="section-subtitle">Who Am I</p>
        <h2 className="section-title">About Me</h2>
        <div className="gold-line" />
        <div className="menu-card">
          {/* Left: Photo */}
          <div className="menu-photo-side">
            <div className="photo-frame">
              <img src="/photo.jpeg" alt="Venkatesh" className="profile-img"/>
              <div className="photo-placeholder">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <span>Your Photo Here</span>
              </div>
              <div className="photo-decor-1" />
              <div className="photo-decor-2" />
            </div>

            <div className="contact-card">
              <div className="contact-row">
                <span className="contact-icon">✉</span>
                <span>venkateshjavvaji121@gmail.com</span>
              </div>
              <div className="contact-row">
                <span className="contact-icon">📍</span>
                <span>Andhra Pradesh, India</span>
              </div>
              <div className="contact-row">
                <span className="contact-icon">🎓</span>
                <span>B.Tech Computer Science</span>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="menu-details-side">
            <div className="menu-header">
              <div className="menu-name-plate">
                <h3>Javvaji Venkateswarlu</h3>
                <p>Full Stack Developer · Java Enthusiast</p>
              </div>
              <div className="availability-badge">
                <span className="dot-pulse" />
                Available for Work
              </div>
            </div>

            <div className="menu-divider">
              <span>— Profile —</span>
            </div>

            <p className="menu-bio">
              A passionate Full Stack Developer with expertise in building scalable web applications
              using Java Spring Boot and React.js. I love crafting clean, efficient solutions to
              complex problems. With a strong foundation in computer science and hands-on project
              experience, I bring both technical depth and creative thinking to every project I work on.
            </p>

            <div className="menu-section">
              <h4 className="menu-section-title">
                <span>⚙</span> Technical Skills
              </h4>
              <div className="skills-grid">
                {skills.map(skill => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </div>

            <div className="menu-section">
              <h4 className="menu-section-title">
                <span>📅</span> Journey
              </h4>
              <div className="timeline">
                {timeline.map((item, i) => (
                  <div key={i} className="timeline-item">
                    <span className="timeline-year">{item.year}</span>
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <strong>{item.title}</strong>
                      <span>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

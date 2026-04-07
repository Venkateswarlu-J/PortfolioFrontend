import React from 'react';
import './Certificates.css';

const certificates = [
  {
    id: 1,
    title: 'Java Full Stack Development',
    issuer: 'Udemy',
    date: 'March 2024',
    credential: 'UC-XXXXXXXX',
    icon: '☕',
    color: '#c9a84c',
    skills: ['Java', 'Spring Boot', 'Hibernate'],
  },
  {
    id: 2,
    title: 'React - The Complete Guide',
    issuer: 'Udemy',
    date: 'January 2024',
    credential: 'UC-YYYYYYYY',
    icon: '⚛️',
    color: '#61dafb',
    skills: ['React', 'Hooks', 'Redux'],
  },
  {
    id: 3,
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'November 2023',
    credential: 'AWS-ZZZZZZZZ',
    icon: '☁️',
    color: '#ff9900',
    skills: ['Cloud', 'EC2', 'S3'],
  },
  {
    id: 4,
    title: 'MySQL Database Design',
    issuer: 'Coursera',
    date: 'September 2023',
    credential: 'COUR-AAAAAAAA',
    icon: '🗄️',
    color: '#00758f',
    skills: ['MySQL', 'SQL', 'Database Design'],
  },
  {
    id: 5,
    title: 'Git & GitHub Masterclass',
    issuer: 'LinkedIn Learning',
    date: 'July 2023',
    credential: 'LI-BBBBBBBB',
    icon: '🔀',
    color: '#f05032',
    skills: ['Git', 'Version Control', 'CI/CD'],
  },
  {
    id: 6,
    title: 'REST API Design',
    issuer: 'Pluralsight',
    date: 'May 2023',
    credential: 'PS-CCCCCCCC',
    icon: '🔗',
    color: '#b87333',
    skills: ['REST', 'API Design', 'HTTP'],
  },
];

export default function Certificates() {
  return (
    <div className="certificates">
      <div className="container">
        <p className="section-subtitle">My Credentials</p>
        <h2 className="section-title">Certificates</h2>
        <div className="gold-line" />

        <div className="certs-grid">
          {certificates.map((cert, i) => (
            <div
              key={cert.id}
              className="cert-card"
              style={{ '--cert-color': cert.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className="cert-ribbon">Certified</div>

              <div className="cert-icon-wrap">
                <span className="cert-icon">{cert.icon}</span>
              </div>

              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">
                  <span className="cert-issuer-label">Issued by</span>
                  <span className="cert-issuer-name">{cert.issuer}</span>
                </div>

                <div className="cert-meta">
                  <span className="cert-date">📅 {cert.date}</span>
                  <span className="cert-id">#{cert.credential}</span>
                </div>

                <div className="cert-skills">
                  {cert.skills.map(s => (
                    <span key={s} className="cert-skill">{s}</span>
                  ))}
                </div>
              </div>

              <div className="cert-footer">
                <div className="cert-seal">
                  <svg viewBox="0 0 40 40" width="40" height="40">
                    <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
                    <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <text x="50%" y="55%" textAnchor="middle" fontSize="8" fill="currentColor" fontFamily="serif">✓</text>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

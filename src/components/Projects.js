import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    tech: ['React', 'Spring Boot', 'MySQL'],
    desc: 'A complete e-commerce solution with product catalog, cart management, order processing, and admin dashboard. Features JWT authentication and RESTful APIs.',
    status: 'Completed',
    year: '2024',
    color: '#c9a84c',
    icon: '🛒',
  },
  {
    id: 2,
    title: 'Student Management System',
    category: 'Backend',
    tech: ['Spring Boot', 'MySQL', 'REST API'],
    desc: 'Comprehensive student information management system with CRUD operations, grade tracking, attendance management, and report generation.',
    status: 'Completed',
    year: '2023',
    color: '#b87333',
    icon: '🎓',
  },
  {
    id: 3,
    title: 'Task Tracker App',
    category: 'Frontend',
    tech: ['React', 'CSS3', 'LocalStorage'],
    desc: 'A Kanban-style task management application with drag-and-drop functionality, priority labels, deadlines, and dark/light theme toggle.',
    status: 'Completed',
    year: '2023',
    color: '#9a8060',
    icon: '✅',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    category: 'API Integration',
    tech: ['React', 'OpenWeather API', 'Chart.js'],
    desc: 'Real-time weather dashboard showing current conditions, 7-day forecast, and historical data visualizations using external weather APIs.',
    status: 'In Progress',
    year: '2024',
    color: '#6a9ab0',
    icon: '🌤',
  },
  {
    id: 5,
    title: 'Chat Application',
    category: 'Full Stack',
    tech: ['React', 'Spring Boot', 'WebSocket'],
    desc: 'Real-time chat application with WebSocket support, private messaging, group rooms, and message history persistence.',
    status: 'Completed',
    year: '2024',
    color: '#7a6ec9',
    icon: '💬',
  },
  {
    id: 6,
    title: 'Portfolio Website',
    category: 'Full Stack',
    tech: ['React', 'Spring Boot', 'MySQL'],
    desc: 'This very portfolio — a full stack application with visitor analytics, feedback system, email integration, and responsive design.',
    status: 'Completed',
    year: '2024',
    color: '#c9a84c',
    icon: '🚀',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'API Integration'];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="projects">
      <div className="container">
        <p className="section-subtitle">What I've Built</p>
        <h2 className="section-title">Projects</h2>
        <div className="gold-line" />

        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className="project-card"
              style={{ '--card-color': project.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className="card-header">
                <span className="project-icon">{project.icon}</span>
                <div className="card-meta">
                  <span className="project-year">{project.year}</span>
                  <span className={`project-status ${project.status === 'In Progress' ? 'in-progress' : ''}`}>
                    {project.status}
                  </span>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-category">{project.category}</p>
              <p className="project-desc">{project.desc}</p>

              <div className="project-tech">
                {project.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>

              <div className="card-footer">
                <button className="card-btn" disabled>View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

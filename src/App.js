import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Feedback from './components/Feedback';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [viewerCount, setViewerCount] = useState(null);

  const API = process.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API}/api/visitors/count`, { method: 'POST' })
      .then(res => res.json())
      .then(data => setViewerCount(data.count))
      .catch(() => setViewerCount(null));
  }, []);

  return (
    <div className="App">
      <Navbar viewerCount={viewerCount} />
      <main>
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="projects"><Projects /></section>
        <section id="certificates"><Certificates /></section>
        <section id="feedback"><Feedback /></section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

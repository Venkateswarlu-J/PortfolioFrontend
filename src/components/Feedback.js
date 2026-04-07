import React, { useState } from 'react';
import axios from 'axios';
import './Feedback.css';

export default function Feedback() {
  const [form, setForm] = useState({ email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.email || !form.message) return;

    setStatus('sending');
    try {
      await axios.post('/api/feedback', form);
      setStatus('success');
      setForm({ email: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="feedback-section">
      <div className="container">
        <div className="feedback-layout">
          <div className="feedback-left">
            <p className="section-subtitle">Say Hello</p>
            <h2 className="section-title">Get In Touch</h2>
            <div className="gold-line" />

            <p className="feedback-intro">
              Have a project in mind, a question, or just want to say hi?
              I'd love to hear from you. Fill out the form and I'll get back to you as soon as possible.
            </p>

            <div className="contact-info">
              <a href="mailto:venkateshjavvaji121@gmail.com" className="contact-item">
                <div className="contact-item-icon">✉</div>
                <div>
                  <span className="contact-item-label">Email</span>
                  <span className="contact-item-value">venkateshjavvaji121@gmail.com</span>
                </div>
              </a>
              <div className="contact-item">
                <div className="contact-item-icon">📍</div>
                <div>
                  <span className="contact-item-label">Location</span>
                  <span className="contact-item-value">Andhra Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="feedback-right">
            <form className="feedback-form" onSubmit={handleSubmit}>
              <div className="form-header">
                <span className="form-label-top">Send a Message</span>
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Gmail</label>
                <div className="input-wrap">
                  <span className="input-icon">✉</span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="yourname@gmail.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    disabled={status === 'sending'}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here... (project inquiries, feedback, or just hello!) the message should be greater than 10 chars!!!"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={status === 'sending'}
                />
              </div>

              <button
                type="submit"
                className={`send-btn ${status === 'sending' ? 'loading' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className="spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="form-status success">
                  <span>✓</span> Message sent successfully! I'll reply soon.
                </div>
              )}
              {status === 'error' && (
                <div className="form-status error">
                  <span>✗</span> Something went wrong. Try emailing directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

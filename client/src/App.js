import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['About', 'Services', 'Gallery', 'Contact'];

const SERVICES = [
  {
    icon: '🎪',
    title: 'Interactive Game Shows',
    desc: 'High-energy hosted game shows that get every guest involved — perfect for all ages and group sizes.',
    tags: ['Birthday Parties', 'Corporates', 'Family Gatherings', 'Haldi & Sangeet'],
  },
  {
    icon: '🫧',
    title: 'Foam Parties',
    desc: 'Immersive foam experiences that turn any event into an unforgettable sensory adventure.',
    tags: ['Haldi', 'Family Getaways', 'Theme Park Events'],
  },
  {
    icon: '🎡',
    title: 'Carnival Games',
    desc: 'A full carnival setup with classic and modern stall games, managed end-to-end by our team.',
    tags: ['Weddings', 'Haldi & Sangeet', 'Birthday Parties', 'Corporates'],
  },
  {
    icon: '🎭',
    title: 'Add-On Entertainment',
    desc: 'DJ, dance troupes, stand-up comedy, mime, magic shows, street magic, activity stalls & international performers.',
    tags: ['All Events', 'On Request'],
  },
];

const AUDIENCES = [
  { emoji: '🎂', label: 'Birthday Parties' },
  { emoji: '💍', label: 'Weddings & Receptions' },
  { emoji: '🌸', label: 'Haldi & Sangeet' },
  { emoji: '🏢', label: 'Corporate Events' },
  { emoji: '👨‍👩‍👧', label: 'Family Gatherings' },
  { emoji: '🎊', label: 'Friends Gatherings' },
];

const STATS = [
  { value: '16+', label: 'Years of Experience' },
  { value: '2000+', label: 'Events Hosted' },
  { value: '10K+', label: 'Happy Guests' },
  { value: '1', label: 'Legendary Host — Mandy' },
];

const EVENT_TYPES = [
  'Birthday Party', 'Wedding Reception', 'Haldi', 'Sangeet',
  'Corporate Event', 'Family Gathering', 'Friends Gathering',
  'Foam Party', 'Theme Park Event', 'Other',
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo">
        Birthday<span className="accent">Bonkers</span>
      </div>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <li key={l}><button onClick={() => scroll(l)}>{l}</button></li>
        ))}
        <li>
          <button className="nav-cta" onClick={() => scroll('Contact')}>Book Now</button>
        </li>
      </ul>
      <button className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-bg-stripes" />
      <div className="hero-content">
        <p className="hero-eyebrow">Carnival Games & Event Services · 16+ Years</p>
        <h1 className="hero-title">
          We Make<br />
          <span className="title-accent">Every Party</span><br />
          Unforgettable
        </h1>
        <p className="hero-sub">
          Full-service carnival games, interactive shows &amp; foam parties for birthdays,
          weddings, corporates &amp; more — led by our energetic host <strong>Mandy</strong>.
        </p>
        <div className="hero-pills">
          {AUDIENCES.map(a => (
            <span key={a.label} className="pill">{a.emoji} {a.label}</span>
          ))}
        </div>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Book Your Event
          </button>
          <button className="btn-outline" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
            Explore Services
          </button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="big-circle" />
        <div className="icon-grid">
          {['🎪','🎠','🫧','🎭','🎊','🎈','🎡','🥳'].map((e,i) => (
            <div key={i} className="icon-cell" style={{ animationDelay: `${i * 0.12}s` }}>{e}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const [ref, inView] = useInView();
  return (
    <section className="stats-bar" ref={ref}>
      {STATS.map((s, i) => (
        <div key={s.label} className={`stat-item ${inView ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.12}s` }}>
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

function Services() {
  const [ref, inView] = useInView();
  return (
    <section className="services-section" id="services" ref={ref}>
      <div className="section-header">
        <p className="section-eyebrow">What We Do</p>
        <h2 className="section-title">Full Carnival. <span className="accent">Zero Stress.</span></h2>
        <p className="section-desc">
          From setup to showtime, Birthday Bonkers handles everything so you can enjoy the party.
        </p>
      </div>
      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <div key={s.title} className={`service-card ${inView ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.15}s` }}>
            <div className="service-icon">{s.icon}</div>
            <h3 className="service-title">{s.title}</h3>
            <p className="service-desc">{s.desc}</p>
            <div className="service-tags">
              {s.tags.map(t => <span key={t} className="service-tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section className="about-section" ref={ref}>
      <div className={`about-text ${inView ? 'visible' : ''}`}>
        <p className="section-eyebrow">Meet the Host</p>
        <h2 className="section-title">The <span className="accent">Mandy</span> Factor</h2>
        <p className="about-body">
          At the heart of every Birthday Bonkers event is <strong>Mandy</strong> — our high-energy,
          crowd-loving host with over 16 years of experience turning ordinary gatherings into memories
          people talk about for years.
        </p>
        <p className="about-body">
          Mandy ensures every guest — young or old, shy or outgoing — feels involved, entertained,
          and genuinely excited. When Mandy takes the mic, the party truly begins.
        </p>
        <div className="mandy-badges">
          <span className="badge">🎤 Expert Host</span>
          <span className="badge">🏆 16+ Years</span>
          <span className="badge">💃 High Energy</span>
          <span className="badge">👨‍👩‍👧 All Ages</span>
        </div>
      </div>
      <div className={`about-visual ${inView ? 'visible' : ''}`}>
        <div className="quote-card">
          <span className="quote-mark">"</span>
          <p>Your event becomes a joyful, smooth, and unforgettable celebration when Birthday Bonkers takes charge.</p>
        </div>
        <div className="stripe-deco" />
      </div>
    </section>
  );
}

function Gallery() {
  const emojis = ['🎪','🫧','🎠','🥳','🎭','🎊','🎈','🎡','🎤','🪩','🎯','🎲'];
  const [ref, inView] = useInView();
  return (
    <section className="gallery-section" id="gallery" ref={ref}>
      <div className="section-header">
        <p className="section-eyebrow">Gallery</p>
        <h2 className="section-title">Party <span className="accent">Moments</span></h2>
        <p className="section-desc">Every event is unique — here's a taste of the Birthday Bonkers experience.</p>
      </div>
      <div className="gallery-grid" ref={ref}>
        {emojis.map((e, i) => (
          <div key={i} className={`gallery-card ${inView ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.07}s`, background: i % 3 === 0 ? 'var(--blush)' : i % 3 === 1 ? 'var(--royal)' : 'var(--ink)' }}>
            <span className="gallery-emoji">{e}</span>
            <p className="gallery-label">{['Carnival Games','Foam Party','Game Show','Birthday Bash','Magic Show','Sangeet Night','Haldi Celebration','Corporate Fun','DJ Night','Dance Troupe','Kids Zone','Wedding Games'][i]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', eventType: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ref, inView] = useInView();

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setStatus({ ok: data.success, msg: data.message || data.error });
      if (data.success) setForm({ name: '', email: '', phone: '', eventType: '', message: '' });
    } catch {
      setStatus({ ok: false, msg: 'Something went wrong. Please call us directly!' });
    }
    setLoading(false);
  };

  return (
    <section className="contact-section" id="contact" ref={ref}>
      <div className={`contact-info ${inView ? 'visible' : ''}`}>
        <p className="section-eyebrow">Get In Touch</p>
        <h2 className="section-title">Let's Plan Your <span className="accent">Party!</span></h2>
        <p className="contact-desc">
          Ready to make your event unforgettable? Drop us a message or reach out directly — we'll get back to you within 24 hours.
        </p>
        <div className="contact-links">
          <a href="tel:+919894063930" className="contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <span className="contact-label">Call / WhatsApp</span>
              <span className="contact-value">+91 98940 63930</span>
            </div>
          </a>
          <a href="https://www.instagram.com/birthdaybonkers?igsh=dWh5cWh0c3g1emM0&utm_source=qr" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">📸</span>
            <div>
              <span className="contact-label">Instagram</span>
              <span className="contact-value">@birthdaybonkers</span>
            </div>
          </a>
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <span className="contact-label">Based In</span>
              <span className="contact-value">Coimbatore, Tamil Nadu</span>
            </div>
          </div>
        </div>
      </div>

      <form className={`contact-form ${inView ? 'visible' : ''}`} onSubmit={submit}>
        <div className="form-row">
          <div className="form-group">
            <label>Your Name *</label>
            <input name="name" value={form.name} onChange={handle} placeholder="Priya Sharma" required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" name="email" value={form.email} onChange={handle} placeholder="priya@email.com" required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handle} placeholder="+91 98XXX XXXXX" />
          </div>
          <div className="form-group">
            <label>Event Type *</label>
            <select name="eventType" value={form.eventType} onChange={handle} required>
              <option value="">Select event type</option>
              {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group full">
          <label>Tell us about your event</label>
          <textarea name="message" value={form.message} onChange={handle} rows={4} placeholder="Date, venue, number of guests, special requests..." />
        </div>
        {status && <div className={`form-status ${status.ok ? 'success' : 'error'}`}>{status.msg}</div>}
        <button type="submit" className="btn-primary submit-btn" disabled={loading}>
          {loading ? 'Sending...' : '🎉 Send Enquiry'}
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">Birthday<span className="accent">Bonkers</span></span>
          <p>Full-Service Events with Full-Time Care</p>
        </div>
        <div className="footer-links">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}>{l}</button>
          ))}
        </div>
        <div className="footer-social">
          <a href="tel:+919894063930">📞 +91 98940 63930</a>
          <a href="https://www.instagram.com/birthdaybonkers?igsh=dWh5cWh0c3g1emM0&utm_source=qr" target="_blank" rel="noreferrer">📸 Instagram</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Birthday Bonkers. All rights reserved. · Coimbatore, Tamil Nadu</p>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}


import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
const NAV_LINKS = ["Home", "Services", "About", "Contact"];

const SERVICES = [
  {
    icon: "⌨️",
    title: "Data Entry",
    desc: "Accurate data input, cleanup, formatting, and organization for everyday business tasks.",
    color: "#6B3FA0",
  },
  {
    icon: "📊",
    title: "Excel Help",
    desc: "Support with formulas, spreadsheets, reports, templates, and practical troubleshooting.",
    color: "#4A2D7A",
  },
  {
    icon: "🌐",
    title: "Website Building",
    desc: "Simple, professional websites for personal brands, small businesses, and service providers.",
    color: "#7B4BB5",
  },
  {
    icon: "🎓",
    title: "IT Training",
    desc: "Clear instruction for students and beginners who want to build confidence with digital tools.",
    color: "#5A3590",
  },
  {
    icon: "🖥️",
    title: "Tech Support",
    desc: "One-to-one help with common computer tasks, setup, file organization, and productivity tools.",
    color: "#3D2468",
  },
  {
    icon: "⚙️",
    title: "Flexible Support",
    desc: "Services can grow over time to match new needs, projects, and learning goals.",
    color: "#8B55C5",
  },
];

const STATS = [
  { value: "20+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24h", label: "Response Time" },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Small Business Owner",
    text: "Completely transformed how I manage my spreadsheets. Patient, clear, and incredibly helpful.",
    avatar: "SM",
  },
  {
    name: "Rahul T.",
    role: "IT Student",
    text: "The training sessions gave me real confidence. I went from struggling to actually enjoying coding.",
    avatar: "JT",
  },
  {
    name: "Nagesh K.",
    role: "Freelancer",
    text: "Had my website up in days. Professional, clean, and exactly what I envisioned.",
    avatar: "LK",
  },
];

function useScrollAnimation() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (section) => {
    setActive(section);
    setMenuOpen(false);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

 // 1. Add this in your <head> or install via: npm install @emailjs/browser
// <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await emailjs.send(
      "service_68yct8f",       // from EmailJS dashboard
      "template_8qi66hg",      // from EmailJS dashboard
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
      "WPh6Qcr73My4JaB6v"        // from EmailJS dashboard
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  } catch (e) {
    alert("Failed to send. Please try again.");
  }
};

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#fafaf9", color: "#1a1525", minHeight: "100vh" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --purple: #5B2D8E;
          --purple-dark: #3d1e63;
          --purple-light: #7B4BB5;
          --navy: #12102a;
          --navy-mid: #1c1a38;
          --accent: #b06aff;
          --text: #1a1525;
          --muted: #6b6480;
          --bg: #fafaf9;
          --card-bg: #ffffff;
        }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }

        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 48px;
          background: rgba(250,250,249,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(91,45,142,0.1);
        }
        .nav-logo {
          font-size: 1.15rem; font-weight: 700;
          color: var(--purple-dark); letter-spacing: -0.5px;
        }
        .nav-links { display: flex; gap: 36px; list-style: none; }
        .nav-link {
          font-size: 0.92rem; font-family: 'Georgia', serif;
          color: var(--muted); cursor: pointer;
          transition: color 0.2s; text-decoration: none;
          letter-spacing: 0.3px;
          background: none; border: none; padding: 0;
        }
        .nav-link:hover, .nav-link.active { color: var(--purple); }
        .nav-link.active { font-weight: 600; }

        .hamburger { display: none; background: none; border: none; cursor: pointer; flex-direction: column; gap: 5px; }
        .hamburger span { display: block; width: 24px; height: 2px; background: var(--purple); border-radius: 2px; transition: 0.3s; }

        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center;
          padding: 120px 24px 80px;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 30%, rgba(91,45,142,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-eyebrow {
          font-size: 0.78rem; letter-spacing: 3px; font-family: 'Georgia', serif;
          text-transform: uppercase; color: var(--purple); font-weight: 600;
          margin-bottom: 20px;
        }
        .hero-title {
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 800; line-height: 1.1;
          color: var(--navy); max-width: 780px;
          letter-spacing: -1.5px; margin-bottom: 22px;
        }
        .hero-title em { font-style: italic; color: var(--purple); }
        .hero-sub {
          font-size: 1.1rem; color: var(--muted);
          max-width: 560px; line-height: 1.75;
          margin-bottom: 44px;
        }
        .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }

        .btn-primary {
          background: var(--purple); color: #fff;
          border: none; border-radius: 50px;
          padding: 14px 34px; font-size: 0.95rem;
          font-weight: 600; cursor: pointer;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
          font-family: 'Georgia', serif;
          box-shadow: 0 4px 20px rgba(91,45,142,0.25);
        }
        .btn-primary:hover { background: var(--purple-dark); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(91,45,142,0.35); }

        .btn-secondary {
          background: transparent; color: var(--purple);
          border: 2px solid var(--purple); border-radius: 50px;
          padding: 13px 34px; font-size: 0.95rem;
          font-weight: 600; cursor: pointer;
          transition: all 0.2s; font-family: 'Georgia', serif;
        }
        .btn-secondary:hover { background: var(--purple); color: #fff; transform: translateY(-2px); }

        .hero-image-strip {
          width: 100%; max-width: 1000px; margin: 60px auto 0;
          height: 280px; border-radius: 20px;
          background: linear-gradient(135deg, #1c1a38 0%, #3d1e63 50%, #12102a 100%);
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
          box-shadow: 0 20px 60px rgba(91,45,142,0.2);
        }
        .hero-code {
          font-family: 'Courier New', monospace; font-size: 0.82rem;
          color: rgba(176,106,255,0.8); padding: 32px;
          text-align: left; line-height: 1.8;
        }
        .hero-code span { color: rgba(255,255,255,0.5); }

        .stats-bar {
          background: var(--navy);
          padding: 48px 48px;
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        .stat-item {
          text-align: center; padding: 20px;
          border-right: 1px solid rgba(255,255,255,0.1);
        }
        .stat-item:last-child { border-right: none; }
        .stat-value { font-size: 2.4rem; font-weight: 800; color: var(--accent); letter-spacing: -1px; }
        .stat-label { font-size: 0.85rem; color: rgba(255,255,255,0.55); margin-top: 6px; letter-spacing: 0.5px; }

        .section { padding: 100px 48px; }
        .section-inner { max-width: 1100px; margin: 0 auto; }
        .section-eyebrow {
          font-size: 0.75rem; letter-spacing: 3px; text-transform: uppercase;
          color: var(--purple); font-weight: 600; margin-bottom: 12px;
        }
        .section-title {
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 800; letter-spacing: -1px; color: var(--navy);
          line-height: 1.15; margin-bottom: 16px;
        }
        .section-sub {
          font-size: 1.05rem; color: var(--muted); max-width: 520px; line-height: 1.75;
        }

        .services-section { background: var(--navy); }
        .services-section .section-title { color: #fff; }
        .services-section .section-sub { color: rgba(255,255,255,0.55); }
        .services-section .section-eyebrow { color: var(--accent); }
        .services-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 20px; margin-top: 56px;
        }
        .service-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; padding: 32px;
          cursor: default;
          transition: background 0.3s, transform 0.3s, border-color 0.3s;
        }
        .service-card:hover {
          background: rgba(176,106,255,0.1);
          transform: translateY(-4px);
          border-color: rgba(176,106,255,0.3);
        }
        .service-icon { font-size: 2rem; margin-bottom: 16px; display: block; }
        .service-title { font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 10px; }
        .service-desc { font-size: 0.9rem; color: rgba(255,255,255,0.55); line-height: 1.7; }

        .about-section { background: var(--bg); }
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; margin-top: 20px; }
        .about-img {
          border-radius: 20px; overflow: hidden;
          background: linear-gradient(135deg, #3d1e63, #1c1a38);
          height: 420px; display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        .about-img-placeholder {
          font-size: 5rem; opacity: 0.4;
        }
        .about-img-overlay {
          position: absolute; bottom: 24px; left: 24px; right: 24px;
          background: rgba(91,45,142,0.85); border-radius: 12px;
          padding: 16px 20px; color: #fff;
          font-size: 0.85rem; backdrop-filter: blur(8px);
        }
        .about-text p { font-size: 1rem; color: var(--muted); line-height: 1.8; margin-bottom: 18px; }
        .about-features { margin: 28px 0; }
        .about-feature {
          display: flex; align-items: flex-start; gap: 14px;
          margin-bottom: 14px;
        }
        .about-feature-icon {
          width: 32px; height: 32px; min-width: 32px;
          background: rgba(91,45,142,0.1); border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.9rem;
        }
        .about-feature-text { font-size: 0.95rem; color: var(--text); font-weight: 500; }

        .testimonials-section { background: #f4f0fa; }
        .testimonials-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 24px; margin-top: 56px;
        }
        .testimonial-card {
          background: #fff; border-radius: 16px;
          padding: 32px; border: 1px solid rgba(91,45,142,0.08);
          box-shadow: 0 4px 20px rgba(0,0,0,0.04);
        }
        .testimonial-stars { color: #f59e0b; font-size: 1rem; margin-bottom: 16px; }
        .testimonial-text { font-size: 0.95rem; color: var(--muted); line-height: 1.75; margin-bottom: 20px; font-style: italic; }
        .testimonial-author { display: flex; align-items: center; gap: 12px; }
        .testimonial-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--purple); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; font-weight: 700;
        }
        .testimonial-name { font-weight: 700; font-size: 0.9rem; color: var(--navy); }
        .testimonial-role { font-size: 0.8rem; color: var(--muted); }

        .cta-section {
          padding: 100px 48px;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"),
            linear-gradient(135deg, #2d1a52 0%, #1c1a38 50%, #12102a 100%);
          text-align: center;
        }
        .cta-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; color: #fff; letter-spacing: -1px; margin-bottom: 18px; }
        .cta-sub { font-size: 1.1rem; color: rgba(255,255,255,0.6); max-width: 560px; margin: 0 auto 40px; line-height: 1.75; }

        .contact-section { background: var(--bg); }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; margin-top: 56px; align-items: start; }
        .contact-form { background: #fff; border-radius: 20px; padding: 40px; box-shadow: 0 4px 30px rgba(0,0,0,0.06); }
        .form-group { margin-bottom: 20px; }
        .form-label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--navy); margin-bottom: 8px; letter-spacing: 0.3px; }
        .form-input, .form-select, .form-textarea {
          width: 100%; padding: 12px 16px;
          border: 1.5px solid #e5e0f0; border-radius: 10px;
          font-size: 0.95rem; color: var(--text);
          background: #faf8fd; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: 'Georgia', serif;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: var(--purple);
          box-shadow: 0 0 0 3px rgba(91,45,142,0.1);
        }
        .form-textarea { resize: vertical; min-height: 130px; }
        .contact-info { padding-top: 8px; }
        .contact-info-item {
          display: flex; align-items: flex-start; gap: 16px;
          margin-bottom: 32px; padding-bottom: 32px;
          border-bottom: 1px solid #ede8f5;
        }
        .contact-info-item:last-child { border-bottom: none; }
        .contact-info-icon {
          width: 48px; height: 48px; min-width: 48px;
          background: rgba(91,45,142,0.1); border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem;
        }
        .contact-info-label { font-size: 0.78rem; font-weight: 600; color: var(--muted); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 4px; }
        .contact-info-value { font-size: 0.97rem; color: var(--navy); font-weight: 600; }
        .contact-info-sub { font-size: 0.85rem; color: var(--muted); margin-top: 2px; }

        .success-msg {
          background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3);
          border-radius: 10px; padding: 14px 18px;
          color: #16a34a; font-size: 0.9rem; font-weight: 600;
          text-align: center; margin-top: 16px;
        }

        .footer {
          background: var(--navy); padding: 48px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 20px;
        }
        .footer-logo { font-size: 1rem; font-weight: 700; color: #fff; }
        .footer-links { display: flex; gap: 28px; list-style: none; }
        .footer-link { color: rgba(255,255,255,0.45); font-size: 0.85rem; cursor: pointer; transition: color 0.2s; }
        .footer-link:hover { color: rgba(255,255,255,0.8); }
        .footer-copy { color: rgba(255,255,255,0.3); font-size: 0.8rem; }

        .mobile-menu {
          display: none; position: fixed; top: 72px; left: 0; right: 0; bottom: 0;
          background: rgba(250,250,249,0.98); z-index: 99;
          flex-direction: column; align-items: center; justify-content: center; gap: 40px;
          backdrop-filter: blur(16px);
        }
        .mobile-menu.open { display: flex; }
        .mobile-nav-link {
          font-size: 1.5rem; font-weight: 700; color: var(--navy);
          background: none; border: none; cursor: pointer; font-family: 'Georgia', serif;
        }
        .mobile-nav-link.active { color: var(--purple); }

        @media (max-width: 900px) {
          .nav { padding: 18px 24px; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .hero { padding: 100px 24px 60px; }
          .stats-bar { grid-template-columns: repeat(2, 1fr); }
          .stat-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.1); }
          .stat-item:nth-child(odd) { border-right: 1px solid rgba(255,255,255,0.1); }
          .stat-item:last-child, .stat-item:nth-last-child(2):nth-child(odd) { border-bottom: none; }
          .services-grid { grid-template-columns: 1fr 1fr; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .about-grid { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .section { padding: 70px 24px; }
          .footer { flex-direction: column; text-align: center; padding: 40px 24px; }
          .cta-section { padding: 70px 24px; }
        }
        @media (max-width: 560px) {
          .services-grid { grid-template-columns: 1fr; }
          .stats-bar { padding: 32px 24px; }
        }
      `}</style>

      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo">Personal IT Services</div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button className={`nav-link ${active === l ? "active" : ""}`} onClick={() => scrollTo(l)}>{l}</button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <button key={l} className={`mobile-nav-link ${active === l ? "active" : ""}`} onClick={() => scrollTo(l)}>{l}</button>
        ))}
      </div>

      {/* HOME */}
      <section id="home" className="hero">
        <AnimatedSection>
          <div className="hero-eyebrow">Personal IT Services</div>
          <h1 className="hero-title">
            Professional IT support &amp; <em>training</em> services
          </h1>
          <p className="hero-sub">
            Practical help with data entry, Excel support, website building, and IT student teaching for individuals and small businesses.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo("Services")}>View Services →</button>
            <button className="btn-secondary" onClick={() => scrollTo("Contact")}>Contact Me</button>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={200}>
          <div className="hero-image-strip">
            <div className="hero-code">
              <div><span style={{color:'rgba(176,106,255,0.6)'}}>const</span> <span style={{color:'#7dd3fc'}}>services</span> <span style={{color:'#fff'}}>= [</span></div>
              <div>&nbsp;&nbsp;<span style={{color:'#a3e635'}}>"Data Entry"</span>,</div>
              <div>&nbsp;&nbsp;<span style={{color:'#a3e635'}}>"Excel Help"</span>,</div>
              <div>&nbsp;&nbsp;<span style={{color:'#a3e635'}}>"Website Building"</span>,</div>
              <div>&nbsp;&nbsp;<span style={{color:'#a3e635'}}>"IT Training"</span>,</div>
              <div><span style={{color:'#fff'}}>];</span></div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Stats */}
      <div className="stats-bar">
        {STATS.map((s, i) => (
          <AnimatedSection key={i} className="stat-item" delay={i * 100}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </AnimatedSection>
        ))}
      </div>

      {/* SERVICES */}
      <section id="services" className="section services-section">
        <div className="section-inner">
          <AnimatedSection>
            <div className="section-eyebrow">What I Offer</div>
            <h2 className="section-title">Core IT Services</h2>
            <p className="section-sub" style={{color:'rgba(255,255,255,0.55)'}}>Everything you need to work smarter with technology — no jargon, just practical results.</p>
          </AnimatedSection>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="service-card">
                  <span className="service-icon">{s.icon}</span>
                  <div className="service-title">{s.title}</div>
                  <div className="service-desc">{s.desc}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="section-inner">
          <div className="about-grid">
            <AnimatedSection>
              <div className="about-img">
                <div className="about-img-placeholder">💻</div>
                <div className="about-img-overlay">
                  <div style={{fontWeight:700,marginBottom:'4px'}}>Available for new projects</div>
                  <div style={{opacity:0.75,fontSize:'0.8rem'}}>Flexible scheduling · Remote & in-person</div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={150}>
              <div className="about-text">
                <div className="section-eyebrow">About</div>
                <h2 className="section-title">Practical IT help with a personal approach</h2>
                <p>Personal IT Services was built to make technology easier to use, understand, and improve for everyday clients, small projects, and students who need clear guidance.</p>
                <p>From data entry and Excel support to website building and IT instruction, the focus is always on dependable service, patient communication, and solutions that fit real needs instead of unnecessary complexity.</p>
                <div className="about-features">
                  {[
                    ["🎯", "Goal-oriented sessions — no wasted time"],
                    ["🤝", "Patient, jargon-free communication"],
                    ["⚡", "Fast turnaround on tasks and projects"],
                    ["🔒", "Confidential handling of your data"],
                  ].map(([icon, text], i) => (
                    <div className="about-feature" key={i}>
                      <div className="about-feature-icon">{icon}</div>
                      <div className="about-feature-text">{text}</div>
                    </div>
                  ))}
                </div>
                <button className="btn-primary" onClick={() => scrollTo("Services")}>View Services →</button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="section-inner">
          <AnimatedSection style={{textAlign:'center'}}>
            <div className="section-eyebrow" style={{textAlign:'center'}}>Client Feedback</div>
            <h2 className="section-title" style={{textAlign:'center'}}>What clients say</h2>
          </AnimatedSection>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="testimonial-card">
                  <div className="testimonial-stars">★★★★★</div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.avatar}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <AnimatedSection>
          <h2 className="cta-title">Ready to work together?</h2>
          <p className="cta-sub">If you need dependable help with digital tasks, Excel support, website building, or IT learning — I'm ready to help.</p>
          <button className="btn-primary" style={{fontSize:'1rem', padding:'16px 40px'}} onClick={() => scrollTo("Contact")}>Get In Touch →</button>
        </AnimatedSection>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <div className="section-inner">
          <AnimatedSection>
            <div className="section-eyebrow">Get In Touch</div>
            <h2 className="section-title">Let's start a conversation</h2>
            <p className="section-sub">Fill in the form and I'll get back to you within 24 hours.</p>
          </AnimatedSection>
          <div className="contact-grid">
            <AnimatedSection delay={100}>
              <div className="contact-form">
                <h3 style={{fontSize:'1.2rem', fontWeight:700, color:'var(--navy)', marginBottom:'28px'}}>Send a Message</h3>
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input className="form-input" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" type="email" placeholder="john@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <select className="form-select" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}>
                    <option value="">— Select a service —</option>
                    <option>Data Entry</option>
                    <option>Excel Help</option>
                    <option>Website Building</option>
                    <option>IT Training</option>
                    <option>Tech Support</option>
                    <option>Flexible Support</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" placeholder="How can I help you?" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                </div>
                <button className="btn-primary" style={{width:'100%', padding:'15px'}} onClick={handleSubmit}>Submit Message</button>
                {submitted && <div className="success-msg">✓ Message sent! I'll be in touch within 24 hours.</div>}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className="contact-info">
                {[
                  ["📍", "Our Office", "Available by appointment", "Remote & in-person sessions"],
                  ["📞", "Phone", "Available on request", "Provided after initial contact"],
                  ["📧", "Email", "hello@personalitservices.com", "Response within 24 hours"],
                  ["🕐", "Working Hours", "Mon–Fri: 9am – 6pm", "Weekend sessions by arrangement"],
                ].map(([icon, label, value, sub], i) => (
                  <div className="contact-info-item" key={i}>
                    <div className="contact-info-icon">{icon}</div>
                    <div>
                      <div className="contact-info-label">{label}</div>
                      <div className="contact-info-value">{value}</div>
                      <div className="contact-info-sub">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">Personal IT Services</div>
        <ul className="footer-links">
          {NAV_LINKS.map(l => (
            <li key={l}><span className="footer-link" onClick={() => scrollTo(l)}>{l}</span></li>
          ))}
        </ul>
        <div className="footer-copy">© {new Date().getFullYear()} Personal IT Services. All rights reserved.</div>
      </footer>
    </div>
  );
}




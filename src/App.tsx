import React, { useState, useEffect } from 'react';
import {
  profile,
  metrics,
  projects,
  skillCategories,
  experiences,
  architecturalPillars,
  education,
  certifications,
} from './data';
import './styles.css';

// Crisp SVG Icons with clean geometry
const Icon = ({ name, size = 18, className = '' }: { name: string; size?: number; className?: string }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'arrow-right':
      return (
        <svg {...common}>
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      );
    case 'arrow-up-right':
      return (
        <svg {...common}>
          <path d="M7 17L17 7M7 7h10v10" />
        </svg>
      );
    case 'download':
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      );
    case 'external':
      return (
        <svg {...common}>
          <path d="M14 4h6v6M20 4l-9 9" />
          <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case 'map-pin':
      return (
        <svg {...common}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'server':
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    case 'database':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5V19A9 3 0 0 0 21 19V5" />
          <path d="M3 12A9 3 0 0 0 21 12" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <path d="m12 2 10 5-10 5L2 7l10-5Z" />
          <path d="m2 17 10 5 10-5" />
          <path d="m2 12 10 5 10-5" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...common}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...common}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      );
    case 'code':
      return (
        <svg {...common}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...common}>
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      );
    default:
      return null;
  }
};

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeArchNode, setActiveArchNode] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  // Apply theme attribute to html tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Scroll listener for sticky header & section highlight
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = ['home', 'architecture', 'projects', 'skills', 'experience', 'about', 'contact'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please complete all required fields (Name, Email, and Message).',
      });
      return;
    }

    const mailtoSubject = encodeURIComponent(formData.subject || `Engineering Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nProject / Opportunity Details:\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setFormStatus({
      type: 'success',
      message: 'Opening your default mail client to dispatch your message directly to Shivam.',
    });
  };

  // Architecture pipeline demo nodes
  const archNodes = [
    {
      step: '01 / INGRESS & AUTH',
      title: 'API Gateway & Security',
      tech: 'REST / GraphQL · OAuth2 & JWT · RBAC · Rate Limiting',
      metric: '< 15ms Latency',
      detail: 'Secure ingress layer handling OAuth2/JWT tokens, granular RBAC, CORS validation, and distributed rate limiting before traffic hits downstream microservices.',
    },
    {
      step: '02 / CORE ENGINE',
      title: 'Microservices & NestJS',
      tech: 'Node.js · Express.js · NestJS · TypeScript',
      metric: '99.99% Uptime',
      detail: 'Stateless, modular domain microservices decoupled through structured service boundaries, enforcing rigorous validation, dependency injection, and clean architecture.',
    },
    {
      step: '03 / ASYNC PIPELINES',
      title: 'Message Queues & AI Agents',
      tech: 'Kafka · RabbitMQ · BullMQ · LangGraph Agents',
      metric: 'Zero-Drop Backpressure',
      detail: 'Asynchronous event streaming and worker queues handling peak loads gracefully, integrated with stateful LangGraph multi-agent execution engines for autonomous workflows.',
    },
    {
      step: '04 / PERSISTENCE',
      title: 'ACID Relational & Vector DBs',
      tech: 'PostgreSQL · pgvector · Redis Cache · MongoDB',
      metric: 'Sub-20ms Retrieval',
      detail: 'Relational data models with index optimization, row-level locking to prevent booking race conditions, Redis caching layers, and pgvector for AI semantic retrieval.',
    },
  ];

  const flagshipProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <div className="site-wrapper">
      {/* Ambient Atmospheric Spotlights */}
      <div className="ambient-spotlight spotlight-hero" />
      <div className="ambient-spotlight spotlight-mid" />
      <div className="ambient-spotlight spotlight-bottom" />

      {/* FLOATING CAPSULE NAVIGATION BAR */}
      <header className="floating-header-wrapper">
        <nav
          className={`floating-nav-capsule ${scrolled ? 'scrolled' : ''}`}
          aria-label="Main Navigation"
        >
          {/* Brand Identity */}
          <a href="#home" className="nav-brand-group" aria-label="Shivam Sharma Home">
            <div className="brand-monogram-emblem">{profile.shortName}</div>
            <div className="brand-title-meta">
              <span className="brand-main-name">Shivam Sharma</span>
              <span className="brand-sub-badge">Full-Stack & AI Architect</span>
            </div>
          </a>

          {/* Center Links Capsule */}
          <div className="center-nav-links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`capsule-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Action Icons & Theme Toggle */}
          <div className="nav-right-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle Theme"
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="social-mini-btn"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Icon name="github" size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-mini-btn"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Icon name="linkedin" size={16} />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-cta-resume"
              aria-label="Download Verified Resume PDF"
            >
              <Icon name="download" size={13} />
              <span>Resume</span>
            </a>
            <button
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="mobile-nav-panel">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href.slice(1) ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary-studio"
                style={{ flex: 1, padding: '12px' }}
              >
                <Icon name="download" size={15} />
                <span>Resume PDF</span>
              </a>
              <button
                onClick={toggleTheme}
                className="social-mini-btn"
                style={{ width: '44px', height: '44px' }}
                title="Toggle Theme"
              >
                <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION — ASYMMETRIC BESPOKE ARCHITECTURE SHOWCASE */}
        <section className="hero-stage container" id="home">
          {/* Real-time Status Ribbon */}
          <div className="hero-status-ribbon">
            <div className="status-capsule-item">
              <span className="status-pulse-dot" />
              <span className="status-badge-full">{profile.availabilityBadge}</span>
              <span className="status-badge-short">{profile.availabilityBadgeShort}</span>
            </div>
            <div className="status-capsule-item" style={{ background: 'var(--bg-card-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-body)' }}>
              <Icon name="map-pin" size={12} />
              <span>Noida / NCR · Open to Full-Time & Relocation</span>
            </div>
            <div className="status-capsule-item" style={{ background: 'var(--bg-card-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-body)' }}>
              <Icon name="terminal" size={12} />
              <span>5.3 Years Experience</span>
            </div>
          </div>

          <div className="hero-asymmetric-grid">
            {/* Left Column: Authoritative Editorial Copy */}
            <div className="hero-editorial-copy">
              <div className="hero-pre-headline">Senior Full-Stack & AI Systems Engineer</div>

              <h1 className="hero-main-title serif-heading">
                Hi, I'm <span className="gradient-title-text italic-serif">Shivam Sharma</span>
              </h1>

              <h2 className="hero-intro-lead">{profile.heroTitle}</h2>

              <p className="hero-detail-lead">{profile.heroDescription}</p>

              {/* Three High-Contrast Action Buttons */}
              <div className="hero-cta-cluster">
                <a href="#projects" className="btn-primary-studio">
                  <span>View My Projects</span>
                  <Icon name="arrow-right" size={16} />
                </a>

                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-studio"
                >
                  <Icon name="download" size={16} />
                  <span>Download Resume</span>
                </a>

                <a href="#contact" className="btn-subtle-studio">
                  <Icon name="mail" size={16} />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Verified Direct Social Channels */}
              <div className="live-telemetry-strip">
                <span className="telemetry-label">Direct Profiles:</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="telemetry-node-pill"
                >
                  <Icon name="github" size={13} />
                  <span>github.com/shivamIndian</span>
                  <Icon name="arrow-up-right" size={10} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="telemetry-node-pill"
                >
                  <Icon name="linkedin" size={13} />
                  <span>linkedin.com/in/shivam-dev-in</span>
                  <Icon name="arrow-up-right" size={10} />
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="telemetry-node-pill"
                  style={{ cursor: 'pointer' }}
                >
                  <Icon name="copy" size={13} />
                  <span>{copiedEmail ? 'Email Copied!' : profile.email}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Studio Portrait Monolith Frame with Floating Badges */}
            <div className="hero-architectural-stage">
              <div className="architect-card-monolith">
                <div className="architect-inner-canvas">
                  <img
                    src={profile.photoUrl}
                    alt="Shivam Sharma — Senior Full-Stack & AI Systems Software Engineer"
                    className="architect-portrait-img"
                    loading="eager"
                  />
                </div>

                {/* Floating Architectural Telemetry Chips (Desktop) */}
                <div className="floating-telemetry-chip chip-pos-top">
                  <div className="chip-telemetry-icon">
                    <Icon name="server" size={18} />
                  </div>
                  <div className="chip-telemetry-text">
                    <strong>React, Node.js & AI</strong>
                    <span>End-to-End Full-Stack Architecture</span>
                  </div>
                </div>

                <div className="floating-telemetry-chip chip-pos-bottom">
                  <div className="chip-telemetry-icon">
                    <Icon name="cpu" size={18} />
                  </div>
                  <div className="chip-telemetry-text">
                    <strong>5.3 Years Experience</strong>
                    <span>High-Availability & Zero-Downtime</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS & CAPABILITIES BENTO STRIP */}
        <section className="metrics-bento-section">
          <div className="container">
            <div className="metrics-bento-grid">
              {metrics.map((item, index) => (
                <div key={index} className="metric-bento-card">
                  <div className="metric-bento-number gradient-title-text">{item.value}</div>
                  <div className="metric-bento-label">{item.label}</div>
                  <div className="metric-bento-sublabel">{item.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* UNIQUE INTERACTIVE ARCHITECTURE WORKFLOW EXPLORER */}
        <section className="architecture-explorer-section container" id="architecture">
          <div className="interactive-arch-box">
            <div className="arch-header">
              <div>
                <div className="section-kicker-badge">
                  <span className="kicker-dot" />
                  <span>SYSTEM ARCHITECTURE BLUEPRINT</span>
                </div>
                <h3 className="serif-heading">
                  How I Engineer <span className="gradient-title-text">Scalable Full-Stack Systems</span>
                </h3>
              </div>
              <p>
                A high-throughput distributed pipeline designed for ACID consistency, zero-drop
                message queuing, sub-20ms semantic retrieval, and Human-in-the-Loop agentic AI.
              </p>
            </div>

            {/* 4 Interactive Architecture Nodes */}
            <div className="pipeline-flow-container">
              {archNodes.map((node, i) => (
                <div
                  key={i}
                  className={`pipeline-node-card ${activeArchNode === i ? 'active' : ''}`}
                  onClick={() => setActiveArchNode(i)}
                >
                  <div className="node-step-tag">{node.step}</div>
                  <h4 className="node-title">{node.title}</h4>
                  <div className="node-tech-stack">{node.tech}</div>
                  <div className="node-metric-badge">{node.metric}</div>
                </div>
              ))}
            </div>

            {/* Active Node Detail Expansion */}
            <div className="arch-active-detail-box">
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--pill-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  flexShrink: 0,
                }}
              >
                <Icon name="sparkles" size={18} />
              </div>
              <div style={{ flex: 1, fontSize: '14.5px', color: 'var(--text-body)', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--text-heading)' }}>{archNodes[activeArchNode].title}:</strong>{' '}
                {archNodes[activeArchNode].detail}
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS SECTION (FLAGSHIP + SECONDARY) */}
        <section className="projects-section-stage container" id="projects">
          <div className="section-title-lockup">
            <div className="section-kicker-badge">
              <span className="kicker-dot" />
              <span>01 / SELECTED WORK</span>
            </div>
            <h2 className="serif-heading">
              Featured <span className="gradient-title-text">Engineering Projects</span>
            </h2>
            <p>
              Real-world systems, autonomous AI platforms, and production-ready microservices built
              with strict adherence to scalability, concurrency, and security.
            </p>
          </div>

          {/* PROJECT 1: OPS PILOT AI (FLAGSHIP HERO LAUNCH TREATMENT) */}
          <article className="flagship-monolith-card">
            <div className="flagship-window-viewport">
              <div className="luxury-browser-shell">
                <div className="browser-header-strip">
                  <div className="browser-traffic-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="browser-url-capsule">
                    <Icon name="sparkles" size={11} />
                    <span>opspilot-ai-vert.vercel.app</span>
                  </div>
                </div>
                <img
                  src={flagshipProject.image}
                  alt={flagshipProject.name}
                  className="browser-preview-img"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="flagship-details-viewport">
              <div>
                <div className="project-category-badge">
                  <Icon name="sparkles" size={13} />
                  <span>{flagshipProject.badge}</span>
                </div>

                <h3 className="project-hero-title">{flagshipProject.name}</h3>

                <p className="project-summary-text">{flagshipProject.description}</p>

                <ul className="project-bullet-features">
                  {flagshipProject.highlights.map((feat, i) => (
                    <li key={i} className="feature-bullet-item">
                      <span className="feature-check-svg">
                        <Icon name="check" size={14} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="project-tech-chips">
                  {flagshipProject.stack.map((item) => (
                    <span key={item} className="tech-chip-tag">
                      {item}
                    </span>
                  ))}
                </div>

                <div>
                  <a
                    href={flagshipProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary-studio"
                  >
                    <span>Launch Live Demo</span>
                    <Icon name="arrow-up-right" size={16} />
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* SECONDARY PROJECTS GRID (AUTO TASKER AI & HOTEL MANAGEMENT) */}
          <div className="secondary-projects-grid">
            {otherProjects.map((project) => (
              <article key={project.number} className="secondary-project-monolith">
                <div className="secondary-window-viewport">
                  <div className="luxury-browser-shell">
                    <div className="browser-header-strip">
                      <div className="browser-traffic-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="browser-url-capsule">
                        <span>{project.liveUrl.replace('https://', '')}</span>
                      </div>
                    </div>
                    <img
                      src={project.image}
                      alt={project.name}
                      className="browser-preview-img"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="secondary-details-viewport">
                  <div className="project-category-badge" style={{ marginBottom: '14px' }}>
                    <span>{project.badge}</span>
                  </div>

                  <h3 className="project-hero-title" style={{ fontSize: '22px' }}>
                    {project.name}
                  </h3>

                  <p className="project-summary-text" style={{ fontSize: '14px' }}>
                    {project.description}
                  </p>

                  <ul className="project-bullet-features">
                    {project.highlights.map((feat, i) => (
                      <li key={i} className="feature-bullet-item">
                        <span className="feature-check-svg">
                          <Icon name="check" size={14} />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-tech-chips" style={{ marginTop: 'auto' }}>
                    {project.stack.map((item) => (
                      <span key={item} className="tech-chip-tag">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary-studio"
                      style={{ padding: '11px 22px', fontSize: '13px' }}
                    >
                      <span>Explore Live Demo</span>
                      <Icon name="arrow-up-right" size={15} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS MATRIX (BENTO GRID) */}
        <section className="skills-matrix-section" id="skills">
          <div className="container">
            <div className="section-title-lockup">
              <div className="section-kicker-badge">
                <span className="kicker-dot" />
                <span>02 / TECHNICAL ARSENAL</span>
              </div>
              <h2 className="serif-heading">
                Specialized <span className="gradient-title-text">Skills & Frameworks</span>
              </h2>
              <p>
                A rigorous foundation in full-stack architecture, backend scalability, concurrent systems,
                asynchronous queues, modern frontend engineering, and cutting-edge agentic AI.
              </p>
            </div>

            <div className="skills-bento-grid">
              {skillCategories.map((cat, idx) => {
                const icons = ['server', 'layers', 'database', 'cpu', 'sparkles', 'cloud'];
                return (
                  <div key={cat.category} className="skill-category-monolith">
                    <div className="skill-monolith-header">
                      <div className="skill-monolith-icon">
                        <Icon name={icons[idx] || 'code'} size={20} />
                      </div>
                      <span className="skill-monolith-index">0{idx + 1}</span>
                    </div>

                    <h3>{cat.title}</h3>
                    <p>{cat.description}</p>

                    <div className="skill-pill-cluster">
                      {cat.skills.map((skill) => (
                        <span key={skill} className="skill-matrix-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section className="about-narrative-section container" id="about">
          <div className="about-narrative-grid">
            <div className="about-editorial-text">
              <div className="section-kicker-badge">
                <span className="kicker-dot" />
                <span>03 / PROFESSIONAL PROFILE</span>
              </div>
              <h3 className="serif-heading">
                Engineering reliable full-stack systems for products that need to{' '}
                <span className="gradient-title-text">scale predictably.</span>
              </h3>

              <p className="about-body-paragraph">{profile.summary}</p>

              <p className="about-body-paragraph">
                Over the past 5.3 years, my core focus has been solving complex engineering problems:
                designing resilient microservice boundaries, optimizing relational data schemas to
                prevent race conditions under peak traffic, and implementing asynchronous job
                processing pipelines using Redis, BullMQ, and RabbitMQ.
              </p>

              <p className="about-body-paragraph">
                Recently, I have focused extensively on AI Systems Architecture: integrating
                LangGraph multi-agent orchestration, pgvector semantic search, and enterprise
                Human-in-the-Loop (HITL) authorization engines into production software.
              </p>

              <div className="about-highlights-matrix">
                <div className="about-highlight-cell">
                  <h5>Distributed Systems</h5>
                  <p>Event-driven message pipelines with RabbitMQ, Redis, BullMQ, and Kafka.</p>
                </div>
                <div className="about-highlight-cell">
                  <h5>Data Integrity</h5>
                  <p>PostgreSQL schema design, query plan optimization, and ACID consistency.</p>
                </div>
                <div className="about-highlight-cell">
                  <h5>Agentic AI Platforms</h5>
                  <p>Multi-agent state machines, RAG, pgvector, and automated remediation.</p>
                </div>
                <div className="about-highlight-cell">
                  <h5>End-to-End Ownership</h5>
                  <p>From architectural blueprints to Docker/Kubernetes cloud CI/CD deployments.</p>
                </div>
              </div>
            </div>

            {/* Architectural Pillars */}
            <div className="pillars-monolith-panel">
              <h4>Architectural Pillars</h4>
              <div>
                {architecturalPillars.map((pillar) => (
                  <div key={pillar.number} className="pillar-monolith-row">
                    <span className="pillar-serial-number">{pillar.number}</span>
                    <div className="pillar-details">
                      <strong>{pillar.title}</strong>
                      <p>{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAREER TIMELINE (VERIFIED ROLES) */}
        <section className="experience-timeline-section" id="experience">
          <div className="container">
            <div className="section-title-lockup">
              <div className="section-kicker-badge">
                <span className="kicker-dot" />
                <span>04 / CAREER MILESTONES</span>
              </div>
              <h2 className="serif-heading">
                Professional <span className="gradient-title-text">Experience</span>
              </h2>
              <p>
                Verified engineering roles spanning tech leadership, microservice architecture,
                high-availability cloud systems, and full-stack software delivery.
              </p>
            </div>

            <div className="career-track-wrapper">
              {experiences.map((exp, idx) => (
                <div key={idx} className="timeline-station">
                  <div className="timeline-station-node" />
                  <div className="timeline-station-card">
                    <div className="station-top-meta">
                      <div>
                        <h3 className="station-role-title">{exp.title}</h3>
                        <div className="station-company-line">
                          <strong>{exp.company}</strong> · {exp.location}
                        </div>
                      </div>
                      <span className="station-period-badge">{exp.period}</span>
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', marginBottom: '14px' }}>
                      {exp.description}
                    </p>

                    <ul className="station-responsibilities-list">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>
                          <span className="station-bullet-diamond">◆</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="station-tags-cluster">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="station-tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials Row */}
            <div className="credentials-bento-row">
              <div className="credential-bento-box">
                <h4>Education</h4>
                <div style={{ marginTop: '12px' }}>
                  <strong style={{ fontSize: '16px', color: 'var(--text-heading)', display: 'block' }}>
                    {education.degree}
                  </strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '13.5px', marginTop: '4px' }}>
                    {education.institution}
                  </div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '11px',
                      color: 'var(--accent-primary)',
                      marginTop: '8px',
                      fontWeight: 600,
                    }}
                  >
                    {education.location} · {education.period}
                  </div>
                </div>
              </div>

              <div className="credential-bento-box">
                <h4>Verified Certifications</h4>
                <ul className="cert-strip-list">
                  {certifications.map((cert, cIdx) => (
                    <li key={cIdx} className="cert-strip-item">
                      <span>{cert.name}</span>
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="cert-verify-link"
                          title={`Verify ${cert.name}`}
                        >
                          <span>{cert.issuer}</span>
                          <Icon name="arrow-up-right" size={12} />
                        </a>
                      ) : (
                        <span>{cert.issuer}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-inquiry-section container" id="contact">
          <div className="contact-monolith-container">
            <div className="contact-split-grid">
              {/* Left Column: Direct Outreach */}
              <div className="contact-direct-pane">
                <div className="section-kicker-badge">
                  <span className="kicker-dot" />
                  <span>05 / INQUIRIES & COLLABORATION</span>
                </div>

                <h2 className="serif-heading">
                  Let's Build Something <span className="gradient-title-text">Great Together</span>
                </h2>

                <p>
                  I'm open to full-time full-stack engineering roles and impactful technical
                  challenges. Let's connect and build something valuable.
                </p>

                <div className="contact-fast-list">
                  <a
                    href={`mailto:${profile.email}`}
                    className="contact-fast-cell"
                    title="Send Email"
                  >
                    <div className="contact-cell-icon">
                      <Icon name="mail" size={18} />
                    </div>
                    <div className="contact-cell-meta">
                      <span className="cell-meta-title">Email Address</span>
                      <span className="cell-meta-val">{profile.email}</span>
                    </div>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-fast-cell"
                    title="LinkedIn Profile"
                  >
                    <div className="contact-cell-icon">
                      <Icon name="linkedin" size={18} />
                    </div>
                    <div className="contact-cell-meta">
                      <span className="cell-meta-title">LinkedIn Profile</span>
                      <span className="cell-meta-val">linkedin.com/in/shivam-dev-in</span>
                    </div>
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-fast-cell"
                    title="GitHub Repository"
                  >
                    <div className="contact-cell-icon">
                      <Icon name="github" size={18} />
                    </div>
                    <div className="contact-cell-meta">
                      <span className="cell-meta-title">GitHub</span>
                      <span className="cell-meta-val">github.com/shivamIndian</span>
                    </div>
                  </a>

                  <div className="contact-fast-cell">
                    <div className="contact-cell-icon">
                      <Icon name="map-pin" size={18} />
                    </div>
                    <div className="contact-cell-meta">
                      <span className="cell-meta-title">Location & Availability</span>
                      <span className="cell-meta-val">{profile.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div>
                <form className="contact-interactive-form" onSubmit={handleFormSubmit}>
                  <div className="form-field-group">
                    <label className="field-label" htmlFor="contact-name">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="field-input"
                      placeholder="e.g. Alex Mercer"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field-group">
                    <label className="field-label" htmlFor="contact-email">
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="field-input"
                      placeholder="alex@company.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-field-group">
                    <label className="field-label" htmlFor="contact-subject">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      className="field-input"
                      placeholder="Full-Stack Engineering / Product Role"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div className="form-field-group">
                    <label className="field-label" htmlFor="contact-message">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      className="field-textarea"
                      placeholder="Tell me about your technical requirements, goals, or role..."
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {formStatus.message && (
                    <div className={`form-feedback-pill ${formStatus.type}`}>
                      {formStatus.message}
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px' }}>
                    <button type="submit" className="btn-primary-studio" style={{ flex: 1 }}>
                      <span>Send Direct Message</span>
                      <Icon name="arrow-up-right" size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-outline-studio"
                      title="Copy Shivam's Email"
                    >
                      <Icon name="copy" size={16} />
                      <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-architect-footer">
        <div className="container footer-capsule-row">
          <div className="footer-identity-group">
            <span className="footer-designed-by">Designed & Built by Shivam Sharma</span>
            <span className="footer-copy-license">
              © {new Date().getFullYear()} Shivam Sharma. All rights reserved.
            </span>
          </div>

          <div className="footer-nav-shortcuts">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="social-mini-btn"
              aria-label="GitHub"
            >
              <Icon name="github" size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-mini-btn"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin" size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="social-mini-btn"
              aria-label="Email"
            >
              <Icon name="mail" size={16} />
            </a>
            <a href="#home" className="footer-back-top-btn" aria-label="Back to top">
              <span>Back to Top</span>
              <Icon name="arrow-up-right" size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

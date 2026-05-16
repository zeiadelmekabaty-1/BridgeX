import React, { useState } from 'react';
import './Profile.css';
import Navbar from '../../components/Navbar';
import JobOfferOverlay from '../job offer overlay/JobOfferOverlay';

const EnvelopeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const PersonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1a3560" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const BriefcaseIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1a3560" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);
const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const DEFAULT_DEVELOPER = {
  id: 0,
  name: 'Alex Rivers',
  initials: 'AR',
  avatarBg: 'linear-gradient(145deg, #cce0ff 0%, #a8c7fa 60%, #7eb5f5 100%)',
  role: 'Senior Frontend Developer',
  rating: 4.7,
  tier: 'SENIOR • GOLD',
  summary: 'Product-focused Senior Fullstack Engineer with 8+ years of experience building scalable distributed systems and high-performance web applications. Expertise in architectural leadership, mentoring engineering teams, and aligning technical roadmaps with business goals.',
  projects: [
    {
      title: 'CloudScale Infrastructure Engine', meta: 'Lead Architect • 2022 - Present',
      desc: 'Designed and implemented a custom Kubernetes operator for automated scaling of microservices across multiple AWS regions. Reduced operational overhead by 40%.',
      stars: 5, review: '"World-class architecture. Zero downtime during the full migration."', reviewer: 'Sarah K., CTO', status: 'COMPLETED',
    },
    {
      title: 'FinTech Real-time Dashboard', meta: 'Senior Fullstack Developer • 2021',
      desc: 'Rebuilt the legacy data visualization layer using WebSockets and React-Query, resulting in 3× faster UI responsiveness and real-time transaction tracking.',
      stars: 4, review: '"Exceptional problem solver. The WebSocket implementation was flawless."', reviewer: 'Mark J., PM', status: 'COMPLETED',
    },
  ],
  tools: ['React / Next.js', 'Node.js', 'GraphQL', 'PostgreSQL'],
  completedTasks: 42,
  completionRate: 92,
};

const StarRating = ({ rating }) => (
  <div className="star-rating">
    {[1, 2, 3, 4, 5].map((star) => (
      <span key={star} className={`star ${star <= Math.floor(rating) ? 'filled' : 'empty'}`}>★</span>
    ))}
  </div>
);

const Profile = ({ onNavigate, profileState, onSendOffer }) => {
  const { developerList, currentIndex: initialIndex } = profileState || {};

  const list = developerList?.length > 0 ? developerList : [DEFAULT_DEVELOPER];

  const [idx, setIdx] = useState(initialIndex ?? 0);

  const current = list[Math.min(idx, list.length - 1)];

  const [showOffer, setShowOffer] = useState(false);

  const handlePrev = () => setIdx((i) => Math.max(0, i - 1));
  const handleNext = () => setIdx((i) => Math.min(list.length - 1, i + 1));

  return (
    <div className="profile-page">
      <JobOfferOverlay
        isOpen={showOffer}
        onClose={() => setShowOffer(false)}
        developer={current}
        onSendOffer={onSendOffer}
      />

      <div className="blur-orb blur-orb--tr" />
      <div className="blur-orb blur-orb--ml" />

      <Navbar activePage="dashboard" onNavigate={onNavigate} />

      <div className="profile-content">

        <div className="nav-arrows">
          <button
            className="arrow-btn"
            aria-label="Previous developer"
            onClick={handlePrev}
            disabled={idx === 0}
          >
            &#8249;
          </button>
          <button
            className="arrow-btn"
            aria-label="Next developer"
            onClick={handleNext}
            disabled={idx >= list.length - 1}
          >
            &#8250;
          </button>
        </div>

        <div className="profile-header-card">
          <div className="developer-profile">
            <div className="avatar-section">
              <div className="avatar-circle" style={{ background: current.avatarBg }}>
                <span className="avatar-initials">{current.initials}</span>
              </div>
              <div className="tier-badge">{current.tier}</div>
            </div>

            <div className="developer-info">
              <h1 className="developer-name">{current.name}</h1>
              <p className="developer-title">{current.role}</p>
              <div className="developer-rating">
                <span className="rating-star">★</span>
                <span className="rating-score">{current.rating}</span>
                <span className="rating-label">(Vetted Expert Score)</span>
              </div>
            </div>
          </div>

          <button className="contact-btn" onClick={() => setShowOffer(true)}>
            <EnvelopeIcon />
            Send Job Offer
          </button>
        </div>

        <div className="profile-layout">

          <div className="main-column">

            <div className="card">
              <div className="card-header">
                <span className="card-icon"><PersonIcon /></span>
                <h2 className="card-title">Professional Summary</h2>
              </div>
              <p className="summary-text">{current.summary}</p>
            </div>

            <div className="card">
              <div className="card-header">
                <span className="card-icon"><BriefcaseIcon /></span>
                <h2 className="card-title">Recent Projects</h2>
              </div>

              {current.projects.map((project, i) => (
                <div key={i} className={`project-item${i === 0 ? ' project-item--first' : ''}`}>
                  <div className="project-layout">
                    <div className={`project-accent-bar${i > 0 ? ' project-accent-bar--gray' : ''}`} />
                    <div className="project-body">
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-meta">{project.meta}</p>
                      <p className="project-desc">{project.desc}</p>
                      <div className="project-review">
                        <StarRating rating={project.stars} />
                        <p className="review-text">
                          {project.review} - {project.reviewer}
                        </p>
                      </div>
                    </div>
                    <span className="status-badge completed">{project.status}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          <div className="sidebar-column">

            <div className="card card--frameworks">
              <h3 className="sidebar-card-title sidebar-card-title--frameworks">Frameworks &amp; Tools</h3>
              <div className="tools-grid">
                {current.tools.map((tool) => (
                  <span key={tool} className="tool-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="card card--performance">
              <h3 className="sidebar-card-title">Performance Dashboard</h3>
              <div className="perf-inner-card">
                <div className="perf-header">
                  <span className="perf-label">Completed Tasks</span>
                  <CheckCircleIcon />
                </div>
                <div className="perf-number">{current.completedTasks}</div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${current.completionRate}%` }} />
                </div>
                <p className="completion-rate">{current.completionRate}% COMPLETION RATE</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

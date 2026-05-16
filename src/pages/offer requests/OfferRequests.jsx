import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import './OfferRequests.css';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
  </svg>
);
const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

const MOCK_CANDIDATES = [
  {
    id: 1, name: 'Sarah Chen', role: 'Senior UX Designer',
    initials: 'SC', avatarBg: 'linear-gradient(135deg, #38bdf8, #6366f1)',
    skills: ['Figma', 'Prototyping'],
    jobOffer: 'Lead Designer', jobType: 'FULL-TIME',
    salaryMin: '$140k', salaryMax: '$165k',
  },
  {
    id: 2, name: 'Ahmed Ali', role: 'Backend Engineer',
    initials: 'AA', avatarBg: 'linear-gradient(135deg, #64748b, #334155)',
    skills: ['Go', 'Redis'],
    jobOffer: 'Staff Engineer', jobType: 'CONTRACT',
    salaryMin: '$180k', salaryMax: '$210k',
  },
  {
    id: 3, name: 'Lina Omar', role: 'Product Manager',
    initials: 'LO', avatarBg: 'linear-gradient(135deg, #f9a8d4, #f472b6)',
    skills: ['Agile', 'SQL'],
    jobOffer: 'Growth PM', jobType: 'FULL-TIME',
    salaryMin: '$155k', salaryMax: '$170k',
  },
  {
    id: 4, name: 'Amer Ali', role: 'DevOps Specialist',
    initials: 'AA', avatarBg: 'linear-gradient(135deg, #fbbf24, #b45309)',
    skills: ['Docker', 'AWS'],
    jobOffer: 'SRE Architect', jobType: 'FULL-TIME',
    salaryMin: '$190k', salaryMax: '$220k',
  },
  {
    id: 5, name: 'Maya Hassan', role: 'Mobile Developer',
    initials: 'MH', avatarBg: 'linear-gradient(135deg, #34d399, #059669)',
    skills: ['React Native', 'Swift'],
    jobOffer: 'iOS Lead', jobType: 'FULL-TIME',
    salaryMin: '$160k', salaryMax: '$185k',
  },
  {
    id: 6, name: 'Omar Sayed', role: 'Data Engineer',
    initials: 'OS', avatarBg: 'linear-gradient(135deg, #f97316, #c2410c)',
    skills: ['Spark', 'Python'],
    jobOffer: 'Data Platform Lead', jobType: 'FULL-TIME',
    salaryMin: '$175k', salaryMax: '$200k',
  },
  {
    id: 7, name: 'Nina Park', role: 'Security Engineer',
    initials: 'NP', avatarBg: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    skills: ['Pentesting', 'SIEM'],
    jobOffer: 'AppSec Lead', jobType: 'FULL-TIME',
    salaryMin: '$195k', salaryMax: '$225k',
  },
  {
    id: 8, name: 'Carlos Reyes', role: 'ML Engineer',
    initials: 'CR', avatarBg: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    skills: ['PyTorch', 'MLflow'],
    jobOffer: 'ML Platform Engineer', jobType: 'CONTRACT',
    salaryMin: '$200k', salaryMax: '$240k',
  },
];

const MOCK_ACTIVITIES = [
  { id: 1, icon: 'check', iconColor: '#059669', iconBg: '#D1FAE5', text: 'Ahmed Ali accepted',  time: '2 hours ago' },
  { id: 2, icon: 'eye',   iconColor: '#2563EB', iconBg: '#DBEAFE', text: 'Marcus viewed offer', time: '5 hours ago' },
  { id: 3, icon: 'clock', iconColor: '#D97706', iconBg: '#FEF3C7', text: 'Sent to Sarah Chen',  time: 'Yesterday'   },
];

const PAGE_SIZE = 4;

const fetchCandidatesPage = async (page, pageSize, extra = []) => {
  const all = [...extra, ...MOCK_CANDIDATES];
  const start = (page - 1) * pageSize;
  return {
    candidates: all.slice(start, start + pageSize),
    total: all.length,
  };
};

const fetchRecentActivity = async () => {
  return MOCK_ACTIVITIES;
};

const fetchAllActivity = async () => {
  return MOCK_ACTIVITIES;
};

const ActivityIcon = ({ type, color, bg }) => (
  <div className="or-activity-icon" style={{ background: bg, color }}>
    {type === 'check' && <CheckIcon />}
    {type === 'eye'   && <EyeIcon />}
    {type === 'clock' && <ClockIcon />}
  </div>
);

const OfferRequests = ({ onNavigate, pendingOffers = [] }) => {
  const [candidates, setCandidates]   = useState([]);
  const [activities, setActivities]   = useState([]);
  const [page, setPage]               = useState(1);
  const [totalCount, setTotalCount]   = useState(0);
  const [loading, setLoading]         = useState(false);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchCandidatesPage(page, PAGE_SIZE, pendingOffers).then((data) => {
      if (!cancelled) {
        setCandidates(data.candidates);
        setTotalCount(data.total);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [page, pendingOffers]);

  useEffect(() => {
    fetchRecentActivity().then(setActivities);
  }, []);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const handleViewAllActivity = () => {
    fetchAllActivity().then(() => {});
  };

  return (
    <div className="or-page">

      <Navbar activePage="requests" onNavigate={onNavigate} />

      <div className="or-content">
        <h1 className="or-page-title">Offer Requests</h1>

        <div className="or-layout">

          <div className="or-table-wrapper">

            <div className="or-table-header">
              <div className="or-col-candidate">Candidate</div>
              <div className="or-col-skills">Skills</div>
              <div className="or-col-offer">Job Offer</div>
              <div className="or-col-salary">Salary</div>
            </div>

            <div className={`or-table-body${loading ? ' or-table-body--loading' : ''}`}>
              {candidates.map((c, i) => {
                const isNew = pendingOffers.some((o) => o.id === c.id);
                return (
                <div key={c.id} className={`or-row${i < candidates.length - 1 ? ' or-row--bordered' : ''}${isNew ? ' or-row--new' : ''}`}>

                  <div className="or-col-candidate">
                    <div className="or-avatar" style={{ background: c.avatarBg }}>
                      {c.initials}
                    </div>
                    <div className="or-candidate-info">
                      <span className="or-candidate-name">
                        {c.name}
                        {isNew && <span className="or-new-badge">NEW</span>}
                      </span>
                      <span className="or-candidate-role">{c.role}</span>
                    </div>
                  </div>

                  <div className="or-col-skills">
                    {c.skills.map((s) => (
                      <span key={s} className="or-skill-tag">{s}</span>
                    ))}
                  </div>

                  <div className="or-col-offer">
                    <span className="or-job-title">{c.jobOffer}</span>
                    <span className="or-job-type">{c.jobType}</span>
                  </div>

                  <div className="or-col-salary">
                    <span>{c.salaryMin}</span>
                    <span className="or-salary-sep">-</span>
                    <span>{c.salaryMax}</span>
                  </div>

                </div>
              );})}
            </div>

            <div className="or-pagination">
              <span className="or-pagination-info">
                Showing {candidates.length} of {totalCount} requests
              </span>
              <div className="or-pagination-btns">
                <button
                  className="or-page-btn"
                  onClick={handlePrev}
                  disabled={page === 1 || loading}
                >
                  Previous
                </button>
                <button
                  className="or-page-btn"
                  onClick={handleNext}
                  disabled={page >= totalPages || loading}
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          <div className="or-sidebar">

            <div className="or-activity-card">
              <div className="or-blob or-blob--lg" />
              <div className="or-blob or-blob--sm" />
              <div className="or-blob or-blob--bl" />

              <h3 className="or-activity-title">Recent Activity</h3>

              <div className="or-activity-list">
                {activities.map((a) => (
                  <div key={a.id} className="or-activity-item">
                    <ActivityIcon type={a.icon} color={a.iconColor} bg={a.iconBg} />
                    <div className="or-activity-text">
                      <span className="or-activity-name">{a.text}</span>
                      <span className="or-activity-time">{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="or-view-all" onClick={handleViewAllActivity}>
                View All Activity
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferRequests;

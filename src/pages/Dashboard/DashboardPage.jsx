import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import './DashboardPage.css';

const SearchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003066" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 1l5 5 5-5" />
  </svg>
);
const CloseIcon = () => (
  <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="1" y1="1" x2="9" y2="9" /><line x1="9" y1="1" x2="1" y2="9" />
  </svg>
);
const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="#331200" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const PrevIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const NextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ROLES_POOL = [
  { role: 'Senior Frontend Developer', category: 'Development', skills: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'NEXT.JS'] },
  { role: 'UI/UX Designer',            category: 'Design',      skills: ['FIGMA', 'PROTOTYPING', 'MOTION'] },
  { role: 'Fullstack Developer',        category: 'Development', skills: ['NODE.JS', 'POSTGRES', 'AWS', 'REACT'] },
  { role: 'Backend Engineer',           category: 'Development', skills: ['GO', 'KUBERNETES', 'DOCKER'] },
  { role: 'Product Designer',           category: 'Design',      skills: ['UX RESEARCH', 'FIGMA', 'STRATEGY'] },
  { role: 'Mobile Developer',           category: 'Development', skills: ['FLUTTER', 'DART', 'FIREBASE'] },
  { role: 'Data Scientist',             category: 'Ai/Data',     skills: ['PYTHON', 'MACHINE LEARNING', 'PANDAS'] },
  { role: 'AI Researcher',              category: 'Ai/Data',     skills: ['DEEP LEARNING', 'NLP', 'PYTORCH'] },
  { role: 'Business Analyst',           category: 'Business',    skills: ['STRATEGY', 'SQL', 'POWERBI'] },
];

const FIRST_NAMES = ['Ahmed', 'Sara', 'Khaled', 'Lina', 'Mohamed', 'Elena', 'Youssef', 'Maya', 'Omar', 'Layla', 'Ziad', 'Nour'];
const LAST_NAMES  = ['Mansour', 'Ibrahim', 'Salem', 'Hassan', 'Ali', 'Zaki', 'Reda', 'Ghanem'];
const LEVELS      = ['Junior', 'Senior', 'Lead'];
const RATINGS     = [4.6, 4.7, 4.8, 4.9, 5.0];

const BIOS = [
  'Specializing in high-performance React architectures and interactive design systems.',
  'Expert in human-centered design and complex data visualization.',
  'Fullstack generalist with a passion for cloud-native architectures and API design.',
  'Distributed systems specialist. Focus on high-concurrency applications and infrastructure.',
  'Turning complex user problems into elegant, simple solutions.',
  'Expert in cross-platform mobile development. Passionate about fluid animations.',
];

const SUMMARIES = [
  'Product-focused Senior Fullstack Engineer with 8+ years building scalable distributed systems. Expertise in architectural leadership, mentoring teams, and aligning technical roadmaps with business goals.',
  'Creative designer with a strong focus on human-centered design and data visualization. Proven track record delivering award-winning products used by millions globally.',
  'Cloud-native infrastructure expert with deep knowledge of Kubernetes and distributed systems. Passionate about reliability engineering and zero-downtime deployments.',
  'Data-driven ML engineer with expertise building production-grade AI systems. Experienced in MLOps and scaling machine learning platforms from prototype to production.',
  'Business strategy professional with strong analytical skills. Expert at bridging the gap between technical teams and executive stakeholders through clear data storytelling.',
  'Mobile development specialist with deep expertise in cross-platform development. Focused on delivering smooth, pixel-perfect experiences with exceptional performance.',
];

const PROJECTS_POOL = [
  [
    {
      title: 'CloudScale Infrastructure Engine', meta: 'Lead Architect • 2022 - Present',
      desc: 'Designed a custom Kubernetes operator for automated scaling across multiple AWS regions. Reduced operational overhead by 40% and improved uptime to 99.99%.',
      stars: 5, review: '"World-class architecture. Zero downtime during the full migration."', reviewer: 'Sarah K., CTO', status: 'COMPLETED',
    },
    {
      title: 'FinTech Real-time Dashboard', meta: 'Senior Developer • 2021',
      desc: 'Rebuilt the legacy visualization layer using WebSockets and React-Query. Achieved 3× faster UI responsiveness and live transaction tracking.',
      stars: 4, review: '"Exceptional problem solver. The WebSocket implementation was flawless."', reviewer: 'Mark J., PM', status: 'COMPLETED',
    },
  ],
  [
    {
      title: 'Design System Overhaul', meta: 'Lead Designer • 2023 - Present',
      desc: 'Redesigned the company-wide design system from scratch with 200+ reusable components. Reduced design-to-dev handoff time by 60%.',
      stars: 5, review: '"Set a new standard for design quality across all our products."', reviewer: 'Alice T., VP Design', status: 'COMPLETED',
    },
    {
      title: 'E-Commerce Mobile App', meta: 'UX Lead • 2022',
      desc: 'Led UX research and interaction design for a mobile shopping experience reaching 2M users. A/B testing improved checkout conversion by 35%.',
      stars: 5, review: '"Outstanding user research skills. The conversion lift spoke for itself."', reviewer: 'James R., Product', status: 'COMPLETED',
    },
  ],
  [
    {
      title: 'Multi-Region Kubernetes Platform', meta: 'DevOps Lead • 2023 - Present',
      desc: 'Built a GitOps-driven Kubernetes platform spanning 5 AWS regions with automated failover. Onboarded 30+ engineering teams with zero friction.',
      stars: 5, review: '"Platform reliability went from 98% to 99.99% overnight."', reviewer: 'Lisa M., CTO', status: 'COMPLETED',
    },
    {
      title: 'CI/CD Pipeline Modernization', meta: 'Backend Architect • 2022',
      desc: 'Replaced a legacy Jenkins stack with GitHub Actions + ArgoCD, cutting deployment time from 45 minutes to under 8 minutes.',
      stars: 4, review: '"Transformed the way our team ships code. A genuine game changer."', reviewer: 'Chris B., EM', status: 'COMPLETED',
    },
  ],
  [
    {
      title: 'Real-time Fraud Detection Engine', meta: 'ML Lead • 2023 - Present',
      desc: 'Designed a streaming ML fraud detection pipeline processing 50 k transactions/sec. Reduced fraud losses by 62% within the first quarter.',
      stars: 5, review: '"The fraud reduction metrics exceeded every expectation."', reviewer: 'Nour A., CISO', status: 'COMPLETED',
    },
    {
      title: 'Recommendation System Overhaul', meta: 'Senior ML Engineer • 2022',
      desc: 'Rebuilt the product recommendation engine with transformer-based collaborative filtering. Increased click-through rate by 48%.',
      stars: 4, review: '"Impressive ML depth. Results delivered fast and accurately."', reviewer: 'Omar F., Data Lead', status: 'COMPLETED',
    },
  ],
  [
    {
      title: 'Strategic Analytics Platform', meta: 'Lead Analyst • 2023 - Present',
      desc: 'Built a self-serve analytics platform enabling 200+ stakeholders to access live KPIs. Eliminated 80% of ad-hoc data requests to engineering.',
      stars: 5, review: '"Transformed how our leadership makes data-driven decisions."', reviewer: 'Hana K., COO', status: 'COMPLETED',
    },
    {
      title: 'Market Expansion Analysis', meta: 'Business Analyst • 2022',
      desc: 'Led quantitative analysis for a 3-country market expansion projecting $12M ARR. Strategy was adopted and exceeded projections by 15%.',
      stars: 4, review: '"Rigorous analysis and crystal-clear communication of complex data."', reviewer: 'Ahmed R., CEO', status: 'COMPLETED',
    },
  ],
  [
    {
      title: 'Cross-Platform Super App', meta: 'Mobile Lead • 2023 - Present',
      desc: 'Architected a Flutter super-app for 5M daily active users, combining payments, social, and commerce in a single codebase across iOS and Android.',
      stars: 5, review: '"Best mobile architecture I have ever seen at this scale."', reviewer: 'Sofia P., CTO', status: 'COMPLETED',
    },
    {
      title: 'Live Sports Streaming App', meta: 'Senior Mobile Dev • 2022',
      desc: 'Rebuilt a live sports streaming app reducing buffering by 70% through adaptive bitrate algorithms and Dart isolates for background processing.',
      stars: 4, review: '"Smooth as butter. Users noticed the quality jump immediately."', reviewer: 'Tarek M., Product Lead', status: 'COMPLETED',
    },
  ],
];

const TOOLS_POOL = [
  ['React / Next.js', 'Node.js', 'GraphQL', 'PostgreSQL'],
  ['Figma', 'Framer', 'Principle', 'Zeplin'],
  ['Go', 'Kubernetes', 'Docker', 'Terraform'],
  ['Python', 'TensorFlow', 'PyTorch', 'MLflow'],
  ['SQL', 'PowerBI', 'Tableau', 'Jira'],
  ['Flutter', 'Swift', 'Kotlin', 'Firebase'],
];

const TIER_MAP = {
  Junior: 'JUNIOR • SILVER',
  Senior: 'SENIOR • GOLD',
  Lead:   'LEAD • PLATINUM',
};

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#38bdf8,#6366f1)',
  'linear-gradient(135deg,#f9a8d4,#f472b6)',
  'linear-gradient(135deg,#64748b,#334155)',
  'linear-gradient(135deg,#34d399,#059669)',
  'linear-gradient(135deg,#f97316,#c2410c)',
  'linear-gradient(135deg,#8b5cf6,#6d28d9)',
];

const buildMockDevelopers = () =>
  Array.from({ length: 30 }, (_, i) => {
    const firstName  = FIRST_NAMES[i % FIRST_NAMES.length];
    const lastName   = LAST_NAMES[Math.floor(i / FIRST_NAMES.length) % LAST_NAMES.length];
    const roleInfo   = ROLES_POOL[i % ROLES_POOL.length];
    const poolIdx    = i % 6;
    const level      = LEVELS[i % LEVELS.length];
    return {
      id:             i + 1,
      name:           `${firstName} ${lastName}`,
      initials:       `${firstName[0]}${lastName[0]}`,
      avatarBg:       AVATAR_GRADIENTS[poolIdx],
      role:           roleInfo.role,
      category:       roleInfo.category,
      skills:         roleInfo.skills.slice(0, 3),
      rating:         RATINGS[i % RATINGS.length],
      level,
      bio:            BIOS[poolIdx],
      summary:        SUMMARIES[poolIdx],
      projects:       PROJECTS_POOL[poolIdx],
      tools:          TOOLS_POOL[poolIdx],
      completedTasks: 20 + (i * 3) % 60,
      completionRate: 75 + (i * 7) % 25,
      tier:           TIER_MAP[level],
    };
  });

export const MOCK_DEVELOPERS = buildMockDevelopers();

const ITEMS_PER_PAGE = 6;

const fetchDevelopers = async ({ page, search, category, level, rating }) => {
  let results = MOCK_DEVELOPERS;
  if (search)             results = results.filter(d => `${d.name} ${d.role} ${d.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase()));
  if (category !== 'All') results = results.filter(d => d.category === category);
  if (level    !== 'All') results = results.filter(d => d.level    === level);
  if (rating   !== 'All') {
    const [minStr, maxStr] = rating.split('-');
    const min = parseFloat(minStr);
    const max = parseFloat(maxStr);
    results = results.filter(d => d.rating >= min && d.rating <= max);
  }
  const start = (page - 1) * ITEMS_PER_PAGE;
  return { developers: results.slice(start, start + ITEMS_PER_PAGE), total: results.length };
};

const FilterDropdown = ({ label, options, selected, onSelect }) => {
  const [open, setOpen] = useState(false);
  const displayed = selected === 'All' ? label : selected;

  return (
    <div className="db-dropdown">
      <button className="db-dropdown-btn" onClick={() => setOpen((o) => !o)}>
        {displayed}
        <ChevronDownIcon />
      </button>
      {open && (
        <div className="db-dropdown-menu">
          {options.map((opt) => (
            <div
              key={opt}
              className={`db-dropdown-item ${selected === opt ? 'active' : ''}`}
              onClick={() => { onSelect(opt); setOpen(false); }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Pagination = ({ page, totalPages, onChange }) => {
  const pages = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1, 2, 3);
    if (page > 4) pages.push('…');
    if (page > 3 && page < totalPages - 2) pages.push(page);
    if (page < totalPages - 3) pages.push('…');
    pages.push(totalPages);
  }

  return (
    <div className="db-pagination">
      <button className="db-page-arrow" onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}>
        <PrevIcon />
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="db-page-ellipsis">…</span>
        ) : (
          <button
            key={p}
            className={`db-page-btn ${page === p ? 'active' : ''}`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        )
      )}
      <button className="db-page-arrow" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
        <NextIcon />
      </button>
    </div>
  );
};

const DashboardPage = ({ onNavigate }) => {
  const [developers, setDevelopers] = useState([]);
  const [total, setTotal]           = useState(0);
  const [loading, setLoading]       = useState(false);
  const [page, setPage]             = useState(1);
  const [search, setSearch]         = useState('');
  const [filters, setFilters]       = useState({ category: 'All', level: 'All', rating: 'All' });

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  const activeChips = useMemo(() =>
    Object.entries(filters).filter(([, v]) => v !== 'All').map(([k, v]) => ({ key: k, value: v })),
    [filters]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchDevelopers({ page, search, ...filters }).then((data) => {
      if (!cancelled) {
        setDevelopers(data.developers);
        setTotal(data.total);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [page, search, filters]);

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleFilter = (key, value) => { setFilters((f) => ({ ...f, [key]: value })); setPage(1); };
  const removeChip   = (key) => handleFilter(key, 'All');
  const clearAll     = () => { setFilters({ category: 'All', level: 'All', rating: 'All' }); setPage(1); };

  const handleViewProfile = (dev) => {
    if (!onNavigate) return;
    const globalIdx = MOCK_DEVELOPERS.findIndex((d) => d.id === dev.id);
    onNavigate('profile', { developerList: MOCK_DEVELOPERS, currentIndex: globalIdx });
  };

  return (
    <div className="db-page">
      <Navbar activePage="dashboard" onNavigate={onNavigate} />

      <div className="db-main">

        <div className="db-hero">
          <div className="db-hero-blur-tr" />
          <div className="db-hero-blur-bl" />
          <div className="db-hero-content">
            <h1 className="db-hero-title">Find the right talent for your team</h1>
            <p className="db-hero-subtitle">
              Search developers based on skills, experience, and performance
              across our curated network of global experts.
            </p>
          </div>
        </div>

        <div className="db-search-section">
          <div className="db-search-wrapper">
            <span className="db-search-icon"><SearchIcon /></span>
            <input
              className="db-search-input"
              type="text"
              placeholder="Search by role (Frontend, UI/UX, Backend...)"
              value={search}
              onChange={handleSearch}
            />
          </div>

          <div className="db-filter-bar">
            <span className="db-filter-label">Filters:</span>

            <FilterDropdown
              label="Category"
              options={['All', 'Design', 'Development', 'Marketing', 'Ai/Data', 'Research', 'Business']}
              selected={filters.category}
              onSelect={(v) => handleFilter('category', v)}
            />
            <FilterDropdown
              label="Level"
              options={['All', 'Junior', 'Senior', 'Lead']}
              selected={filters.level}
              onSelect={(v) => handleFilter('level', v)}
            />
            <FilterDropdown
              label="Rating"
              options={['All', '1-2', '2-3', '3-4', '4-5']}
              selected={filters.rating}
              onSelect={(v) => handleFilter('rating', v)}
            />

            {activeChips.length > 0 && (
              <>
                <div className="db-filter-divider" />
                <div className="db-chips">
                  {activeChips.map((chip) => (
                    <span key={chip.key} className="db-chip">
                      {chip.value}
                      <button className="db-chip-remove" onClick={() => removeChip(chip.key)} aria-label="Remove filter">
                        <CloseIcon />
                      </button>
                    </span>
                  ))}
                  <button className="db-clear-all" onClick={clearAll}>Clear all</button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className={`db-grid ${loading ? 'db-grid--loading' : ''}`}>
          {developers.map((dev, index) => (
            <div key={dev.id} className="db-card" style={{ animationDelay: `${0.17 + index * 0.055}s` }}>
              <div className="db-card-header">
                <div className="db-card-identity">
                  <div className="db-card-avatar" style={{ background: dev.avatarBg }}>
                    {dev.initials}
                  </div>
                  <div>
                    <h3 className="db-card-name">{dev.name}</h3>
                    <p className="db-card-role">{dev.role}</p>
                  </div>
                </div>
                <div className="db-rating-badge">
                  <StarIcon />
                  <span>{dev.rating}</span>
                </div>
              </div>

              <div className="db-card-skills">
                {dev.skills.map((s) => (
                  <span key={s} className="db-skill-tag">{s}</span>
                ))}
              </div>

              <p className="db-card-bio">{dev.bio}</p>

              <button className="db-view-profile-btn" onClick={() => handleViewProfile(dev)}>
                View Profile
              </button>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination page={page} totalPages={totalPages} onChange={(p) => setPage(p)} />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;

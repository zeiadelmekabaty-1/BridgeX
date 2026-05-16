import React from 'react';
import './Navbar.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const HelpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><circle cx="12" cy="17" r="0.5" fill="currentColor" />
  </svg>
);

const DefaultAvatarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.92)" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-3.866 3.582-7 8-7s8 3.134 8 7" />
  </svg>
);

const NAV_LINKS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'requests',  label: 'Requests'  },
  { id: 'settings',  label: 'Settings'  },
  { id: 'profile-page', label: 'Profile' },
];

const Navbar = ({ activePage, onNavigate }) => (
  <nav className="app-navbar">
    <div className="app-navbar-brand">
      <span className="app-brand-name">BridgeX</span>
    </div>

    <ul className="app-nav-links">
      {NAV_LINKS.map((link) => (
        <li
          key={link.id}
          className={activePage === link.id ? 'active' : ''}
          onClick={() => onNavigate && onNavigate(link.id)}
        >
          {link.label}
        </li>
      ))}
    </ul>

    <div className="app-navbar-actions">
      <div className="app-search-bar">
        <SearchIcon />
        <input type="text" placeholder="Search..." />
      </div>
      <button className="app-icon-btn" aria-label="Help"><HelpIcon /></button>
      <div className="app-user-avatar">
        <DefaultAvatarIcon />
      </div>
    </div>
  </nav>
);

export default Navbar;

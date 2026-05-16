import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import './CompanySettings.css';

const BellIcon = () => (
  <svg width="20" height="21" viewBox="0 0 24 24" fill="none" stroke="#09468C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="16" height="20" viewBox="0 0 24 24" fill="none" stroke="#09468C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#BA1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <circle cx="12" cy="16" r="0.5" fill="#BA1A1A" />
  </svg>
);

const KeyIcon = () => (
  <svg width="14" height="8" viewBox="0 0 20 12" fill="none" stroke="#384763" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5" cy="6" r="4.5" />
    <line x1="9.5" y1="6" x2="20" y2="6" />
    <line x1="17" y1="6" x2="17" y2="9" />
    <line x1="14" y1="6" x2="14" y2="9" />
  </svg>
);

const LogoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BA1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BA1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

const Toggle = ({ checked, onChange }) => (
  <button
    className={`cs-toggle${checked ? ' cs-toggle--on' : ''}`}
    onClick={() => onChange(!checked)}
    role="switch"
    aria-checked={checked}
  >
    <div className="cs-toggle-knob" />
  </button>
);

const CompanySettings = ({ onNavigate }) => {
  const [emailNotif, setEmailNotif]           = useState(true);
  const [toast, setToast]                     = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="cs-page">

      {toast && (
        <div className={`cs-toast${toast.type === 'danger' ? ' cs-toast--danger' : ''}`}>
          {toast.msg}
        </div>
      )}

      {showDeleteConfirm && (
        <div className="cs-modal-overlay">
          <div className="cs-modal">
            <h3 className="cs-modal-title">Delete Account</h3>
            <p className="cs-modal-body">
              Are you sure? This action cannot be undone and all your data will be permanently deleted.
            </p>
            <div className="cs-modal-actions">
              <button className="cs-modal-cancel" onClick={() => setShowDeleteConfirm(false)}>Cancel</button>
              <button
                className="cs-modal-confirm"
                onClick={() => { setShowDeleteConfirm(false); showToast('Account deleted', 'danger'); }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <Navbar activePage="settings" onNavigate={onNavigate} />

      <div className="cs-content">
        <div className="cs-card">

          <div className="cs-card-header">
            <h1 className="cs-title">Company Settings</h1>
            <p className="cs-subtitle">
              Manage your organization's identity, security, and notification preferences.
            </p>
          </div>

          <div className="cs-section">
            <div className="cs-section-header">
              <span className="cs-section-icon"><BellIcon /></span>
              <h2 className="cs-section-title">Notifications</h2>
            </div>
            <div className="cs-notif-row">
              <div className="cs-row-info">
                <div className="cs-row-label">Email notifications</div>
                <div className="cs-row-desc">
                  Receive weekly activity summaries and direct candidate updates via email.
                </div>
              </div>
              <Toggle
                checked={emailNotif}
                onChange={(val) => {
                  setEmailNotif(val);
                  showToast(val ? 'Email notifications enabled ✓' : 'Email notifications disabled');
                }}
              />
            </div>
          </div>

          <div className="cs-section">
            <div className="cs-section-header">
              <span className="cs-section-icon"><ShieldIcon /></span>
              <h2 className="cs-section-title">Security</h2>
            </div>
            <div className="cs-security-row">
              <div className="cs-row-info">
                <div className="cs-row-label">Password Management</div>
                <div className="cs-row-desc">Update your organization's administrative password.</div>
              </div>
              <button
                className="cs-change-pwd-btn"
                onClick={() => onNavigate('change-password')}
              >
                <KeyIcon />
                Change password
              </button>
            </div>
          </div>

          <div className="cs-section cs-section--danger">
            <div className="cs-section-header">
              <span className="cs-section-icon"><AlertCircleIcon /></span>
              <h2 className="cs-section-title cs-section-title--danger">Danger Zone</h2>
            </div>

            <div className="cs-danger-row">
              <div className="cs-row-info">
                <div className="cs-danger-label">Sign Out</div>
                <div className="cs-danger-desc">Safely end your current session across all devices.</div>
              </div>
              <button
                className="cs-danger-btn"
                onClick={() => showToast('Signed out successfully', 'danger')}
              >
                <LogoutIcon />
                Logout
              </button>
            </div>

            <div className="cs-danger-row">
              <div className="cs-row-info">
                <div className="cs-danger-label">Delete Account</div>
                <div className="cs-danger-desc">Once deleted, your account and data can't be recovered.</div>
              </div>
              <button className="cs-danger-btn" onClick={() => setShowDeleteConfirm(true)}>
                <TrashIcon />
                Delete
              </button>
            </div>
          </div>

          <div className="cs-footer">
            <button className="cs-discard-btn">Discard Changes</button>
            <button
              className="cs-save-btn"
              onClick={() => showToast('Settings saved successfully ✓')}
            >
              <SaveIcon />
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CompanySettings;

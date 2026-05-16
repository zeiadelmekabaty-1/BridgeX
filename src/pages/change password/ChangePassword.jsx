import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import './ChangePassword.css';

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#747683" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#747683" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const CheckCircleFilledIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#003066" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5-4.5-4.5 1.41-1.41L10 13.67l7.09-7.09 1.41 1.41L10 16.5z" />
  </svg>
);

const CircleEmptyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#747683" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const InfoFilledIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="#003066" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
  </svg>
);

const LockSmallIcon = () => (
  <svg width="8" height="10" viewBox="0 0 24 24" fill="none" stroke="#434652" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const ReqItem = ({ met, text }) => (
  <div className={`cp-req-item${met ? ' cp-req-item--met' : ''}`}>
    {met ? <CheckCircleFilledIcon /> : <CircleEmptyIcon />}
    <span className="cp-req-text">{text}</span>
  </div>
);

const ChangePassword = ({ onNavigate }) => {
  const [currentPwd,  setCurrentPwd]  = useState('');
  const [newPwd,      setNewPwd]      = useState('');
  const [confirmPwd,  setConfirmPwd]  = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew,     setShowNew]     = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [toast,       setToast]       = useState(null);

  const req8       = newPwd.length >= 8;
  const reqUpper   = /[A-Z]/.test(newPwd);
  const reqSpecial = /[0-9!@#$%^&*]/.test(newPwd);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    if (!currentPwd)                      return showToast('Please enter current password', 'error');
    if (!req8 || !reqUpper || !reqSpecial) return showToast("Password doesn't meet requirements", 'error');
    if (newPwd !== confirmPwd)             return showToast("Passwords don't match", 'error');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast('Password updated successfully ✓');
      setTimeout(() => onNavigate('settings'), 1500);
    }, 1500);
  };

  const confirmBorderClass =
    confirmPwd && confirmPwd !== newPwd ? ' cp-input--mismatch' :
    confirmPwd && confirmPwd === newPwd ? ' cp-input--match'    : '';

  return (
    <div className="cp-page">
      {toast && (
        <div className={`cp-toast${toast.type === 'error' ? ' cp-toast--error' : ''}`}>
          {toast.msg}
        </div>
      )}

      <Navbar activePage="settings" onNavigate={onNavigate} />

      <div className="cp-content">
        <div className="cp-card">

          <div className="cp-card-header">
            <h1 className="cp-title">Change Password</h1>
            <p className="cp-subtitle">Update your password to keep your account secure and protected.</p>
          </div>

          <div className="cp-form">

            <div className="cp-field">
              <label className="cp-label">Current Password</label>
              <div className="cp-input-wrapper">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  className="cp-input"
                  placeholder="Enter current password"
                  value={currentPwd}
                  onChange={(e) => setCurrentPwd(e.target.value)}
                />
                <button className="cp-eye-btn" onClick={() => setShowCurrent((v) => !v)} type="button" aria-label="Toggle visibility">
                  {showCurrent ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <div className="cp-field">
              <label className="cp-label">New Password</label>
              <div className="cp-input-wrapper">
                <input
                  type={showNew ? 'text' : 'password'}
                  className="cp-input"
                  placeholder="Enter new password"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                />
                <button className="cp-eye-btn" onClick={() => setShowNew((v) => !v)} type="button" aria-label="Toggle visibility">
                  {showNew ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <div className="cp-requirements">
              <div className="cp-req-header">
                <InfoFilledIcon />
                <span className="cp-req-title">Password Requirements</span>
              </div>
              <div className="cp-req-list">
                <ReqItem met={req8}       text="At least 8 characters long" />
                <ReqItem met={reqUpper}   text="One uppercase letter" />
                <ReqItem met={reqSpecial} text="One number or special character" />
              </div>
            </div>

            <div className="cp-field cp-field--padded">
              <label className="cp-label">Confirm New Password</label>
              <input
                type="password"
                className={`cp-input${confirmBorderClass}`}
                placeholder="Re-type new password"
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
              />
              {confirmPwd && confirmPwd !== newPwd && (
                <span className="cp-hint cp-hint--error">Passwords don't match</span>
              )}
              {confirmPwd && confirmPwd === newPwd && (
                <span className="cp-hint cp-hint--success">Passwords match ✓</span>
              )}
            </div>

            <div className="cp-actions">
              <button className="cp-save-btn" onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : 'Save New Password'}
              </button>
              <button className="cp-cancel-btn" onClick={() => onNavigate('settings')} type="button">
                Cancel
              </button>
            </div>

          </div>

          <div className="cp-footer">
            <LockSmallIcon />
            <span className="cp-footer-text">End-to-End Encrypted Session</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ChangePassword;

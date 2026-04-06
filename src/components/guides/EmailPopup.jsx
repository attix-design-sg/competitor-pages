import { useState, useEffect } from 'react';

export default function EmailPopup({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="popup-overlay" onClick={handleOverlayClick}>
      <div className="popup-modal">
        <button className="popup-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {submitted ? (
          <div className="popup-success">
            <div className="popup-success-icon">✉️</div>
            <h2 className="popup-success-title">You're in!</h2>
            <p className="popup-success-text">
              Welcome to The Signal. Your first brief lands at 6:30 AM ET tomorrow.
            </p>
          </div>
        ) : (
          <>
            <div className="popup-icon">📈</div>
            <h2 className="popup-title">Get The Signal in Your Inbox</h2>
            <p className="popup-subtitle">
              Join 2M+ investors. Free market intel every morning at 6:30 AM ET.
              Free forever.
            </p>
            <form className="popup-form" onSubmit={handleSubmit}>
              <input
                className="popup-input"
                type="email"
                placeholder="Enter your email address"
                autoFocus
                required
              />
              <button type="submit" className="popup-submit">
                Subscribe to The Signal →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

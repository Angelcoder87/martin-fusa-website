
import { useEffect, useState } from 'react';
import { Cookie, X, ShieldCheck } from 'lucide-react';

import './CookieNotice.css';

function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('martin-cookie-notice-dismissed');

    if (!dismissed) {
      setVisible(true);
    }
  }, []);

  const dismissNotice = () => {
    localStorage.setItem('martin-cookie-notice-dismissed', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="dialog" aria-label="Cookie notice">
      <div className="cookie-notice-icon">
        <Cookie size={23} />
      </div>

      <div className="cookie-notice-content">
        <h3>Your privacy matters</h3>

        <p>
          This website uses essential technologies to keep it working and
          protect submitted forms. Your theme preference may also be saved
          in your browser.
        </p>

        <div className="cookie-notice-links">
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>

          <a href="/cookie-policy" target="_blank" rel="noopener noreferrer">
            Cookie Policy
          </a>
        </div>
      </div>

      <button
        type="button"
        className="cookie-notice-dismiss"
        onClick={dismissNotice}
      >
        Got it
      </button>

      <button
        type="button"
        className="cookie-notice-close"
        onClick={dismissNotice}
        aria-label="Close cookie notice"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default CookieNotice;


import { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Manifesto from './components/Manifesto';
import VoiceForm from './components/VoiceForm';
import Support from './components/Support';
import PrivacyPolicy from './components/PrivacyPolicy';
import CookiePolicy from './components/CookiePolicy';
import CookieNotice from './components/CookieNotice';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('martin-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('martin-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(current =>
      current === 'dark' ? 'light' : 'dark'
    );
  };

  const currentPath = window.location.pathname.replace(/\/$/, '');

  const isPrivacyPolicy = currentPath === '/privacy-policy';
  const isCookiePolicy = currentPath === '/cookie-policy';

  return (
    <div className={`app theme-${theme}`}>
      <CookieNotice />

      {isPrivacyPolicy ? (
        <PrivacyPolicy />
      ) : isCookiePolicy ? (
        <CookiePolicy />
      ) : (
        <>
          <Navbar
            theme={theme}
            toggleTheme={toggleTheme}
          />

          <main>
            <Hero />
            <About />
            <Manifesto />
            <VoiceForm />
            <Support />
          </main>
        </>
      )}

    </div>
  );
}

export default App;






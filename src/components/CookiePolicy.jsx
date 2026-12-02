
import { motion } from 'framer-motion';
import { ArrowLeft, Cookie } from 'lucide-react';

import './PrivacyPolicy.css';

function CookiePolicy() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">

        <a href="/" className="privacy-back">
          <ArrowLeft size={18} />
          Back to Home
        </a>

        <motion.header
          className="privacy-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="privacy-icon">
            <Cookie size={30} />
          </div>

          <span>WE RESPECT YOUR PRIVACY</span>

          <h1>Cookie Policy</h1>

          <p>
            Learn how this website uses cookies and similar
            technologies to support security and improve
            your browsing experience.
          </p>

          <small>Last updated: 2 December 2026</small>
        </motion.header>

        <motion.article
          className="privacy-content glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >

          <section>
            <h2>1. Introduction</h2>
            <p>
              This Cookie Policy explains how the Martin Fusa
              campaign website uses cookies and similar
              technologies when you visit
              martinfusa.co.ke.
            </p>
          </section>

          <section>
            <h2>2. What Are Cookies?</h2>
            <p>
              Cookies are small text files that websites may
              store on your device through your browser.
              They can help websites remember preferences,
              support security and understand how visitors
              interact with a website.
            </p>
            <p>
              Similar technologies, such as local storage,
              can also store information in your browser.
            </p>
          </section>

          <section>
            <h2>3. How This Website Uses Browser Storage</h2>
            <p>
              This website uses browser local storage to
              remember your preferred display theme,
              such as dark mode or light mode.
            </p>
            <p>
              This preference is stored on your device so
              that your selected theme can be maintained
              when you return to the website.
            </p>
          </section>

          <section>
            <h2>4. Security and Third-Party Technologies</h2>
            <p>
              The Your Voice form uses Cloudflare Turnstile
              to help protect the website against spam and
              automated submissions.
            </p>
            <p>
              Cloudflare may process technical information
              and use cookies or similar technologies as
              part of its security services. Its practices
              are governed by its own privacy and cookie
              policies.
            </p>
            <p>
              We do not use this security feature to
              advertise products or services.
            </p>
          </section>

          <section>
            <h2>5. Types of Technologies We Use</h2>
            <p>
              Based on the website's current functionality,
              the technologies include:
            </p>
            <ul>
              <li>
                Browser local storage for remembering
                your display theme.
              </li>
              <li>
                Third-party security technologies used
                by Cloudflare Turnstile.
              </li>
            </ul>
            <p>
              We do not intentionally use advertising
              cookies on this website.
            </p>
          </section>

          <section>
            <h2>6. Managing Cookies and Browser Storage</h2>
            <p>
              You can manage or delete cookies through
              your browser settings. Most browsers also
              allow you to clear stored website data.
            </p>
            <p>
              Clearing this website's local storage may
              reset your saved display preference.
            </p>
            <p>
              Blocking certain third-party technologies
              may affect security checks or the ability
              to submit the Your Voice form.
            </p>
          </section>

          <section>
            <h2>7. Third-Party Policies</h2>
            <p>
              For more information about Cloudflare's
              practices, you can review:
            </p>
            <ul>
              <li>
                <a
                  href="https://www.cloudflare.com/privacypolicy/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cloudflare Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://www.cloudflare.com/cookie-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cloudflare Cookie Policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2>8. Changes to This Policy</h2>
            <p>
              This policy may be updated if the website's
              technology or data practices change.
              The latest version will be published on
              this page with its updated date.
            </p>
          </section>

          <section>
            <h2>9. Contact Us</h2>
            <p>
              If you have questions about this Cookie
              Policy, contact the campaign:
            </p>

            <div className="privacy-contact">
              <p><strong>Martin Fusa Campaign</strong></p>
              <p>Umoja II Ward, Nairobi County, Kenya</p>
              <p>
                Email:{' '}
                <a href="mailto:oyugamartin@gmail.com">
                  oyugamartin@gmail.com
                </a>
              </p>
              <p>
                Phone:{' '}
                <a href="tel:+254715964302">
                  0715 964 302
                </a>
              </p>
            </div>
          </section>

          <p className="privacy-note">
            This policy describes the website's currently
            known functionality. Actual cookies and
            third-party storage should be checked periodically
            as website services and configurations change.
          </p>

        </motion.article>

        <footer className="privacy-footer">
          © {new Date().getFullYear()} Martin Fusa Campaign.
          All rights reserved.
        </footer>

      </div>
    </main>
  );
}

export default CookiePolicy;

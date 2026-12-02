
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import './PrivacyPolicy.css';

function PrivacyPolicy() {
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
            <ShieldCheck size={30} />
          </div>

          <span>YOUR PRIVACY MATTERS</span>
          <h1>Privacy Policy</h1>

          <p>
            How Martin Fusa's campaign collects, uses,
            protects and manages your personal information.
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
              Martin Fusa's campaign for Member of County Assembly
              (MCA), Umoja II Ward, respects your privacy and is
              committed to protecting the personal information
              you share through this website.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <p>When you use the Your Voice form, we may collect:</p>
            <ul>
              <li>Your name.</li>
              <li>Your estate or area of residence.</li>
              <li>The topic of your concern.</li>
              <li>The message or feedback you submit.</li>
              <li>Your privacy consent confirmation.</li>
            </ul>
            <p>
              Technical information used to protect the form
              against spam and automated submissions may also
              be processed.
            </p>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>
            <p>Information submitted through this website may be used to:</p>
            <ul>
              <li>Understand concerns raised by Umoja II residents.</li>
              <li>Review community feedback and priorities.</li>
              <li>Respond to enquiries where appropriate.</li>
              <li>Improve communication and community engagement.</li>
              <li>Protect the website against spam and misuse.</li>
            </ul>
          </section>

          <section>
            <h2>4. Data Sharing</h2>
            <p>
              We do not sell your personal information. Information
              may be processed by service providers who help operate
              and secure this website, such as website hosting,
              database and spam-protection providers.
            </p>
            <p>
              Information may also be disclosed where required
              by applicable law. We do not publish individual
              submissions on this website.
            </p>
          </section>

          <section>
            <h2>5. Data Storage and Security</h2>
            <p>
              Information submitted through the website is stored
              using digital systems managed for the campaign.
              Reasonable measures are taken to protect it against
              unauthorised access, loss, misuse or disclosure.
            </p>
            <p>
              However, no internet transmission or electronic
              storage system can be guaranteed to be completely
              secure.
            </p>
          </section>

          <section>
            <h2>6. Data Retention</h2>
            <p>
              Personal information is retained only for as long
              as reasonably necessary for the purposes described
              in this policy, or as required by applicable law.
            </p>
          </section>

          <section>
            <h2>7. Your Privacy Rights</h2>
            <p>
              Subject to applicable Kenyan data protection law,
              you may have the right to:
            </p>
            <ul>
              <li>Request access to your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion where legally applicable.</li>
              <li>Object to or restrict certain processing.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>
          </section>

          <section>
            <h2>8. Cookies and Website Technologies</h2>
            <p>
              This website may use essential browser storage to
              remember preferences, such as your selected display
              theme. Security services may also use technical
              information to help prevent automated abuse.
            </p>
          </section>

          <section>
            <h2>9. Children's Privacy</h2>
            <p>
              This website is not intended to knowingly collect
              personal information from children without
              appropriate consent or another lawful basis.
            </p>
          </section>

          <section>
            <h2>10. Changes to This Policy</h2>
            <p>
              This Privacy Policy may be updated when our
              practices or legal obligations change. The latest
              version will be published on this page with its
              updated date.
            </p>
          </section>

          <section>
            <h2>11. Contact Us</h2>
            <p>
              For questions, requests or concerns about your
              personal information, contact the campaign:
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
            This policy is intended to explain the campaign's
            privacy practices. It should be reviewed against the
            campaign's actual data-handling arrangements and
            applicable Kenyan law before publication.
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

export default PrivacyPolicy;

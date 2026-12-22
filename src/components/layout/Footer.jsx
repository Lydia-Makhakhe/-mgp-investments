
import { Link } from 'react-router-dom';

import {
  ArrowUpRight,
  ArrowUp,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

import './Footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/#what-we-do' },
  { label: 'About Us', to: '/about' },
  { label: 'Projects', to: '/projects' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
];

/* =========================================
   SOCIAL MEDIA ICONS
========================================= */

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="0.8"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2H6.8v3.2h2.8V21h3.9Z" />
    </svg>
  );
}

/* =========================================
   FOOTER COMPONENT
========================================= */

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* MAIN FOOTER */}

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <Link
              to="/"
              className="footer-logo-link"
              aria-label="MGP Investments home"
            >
              <img
                src="/images/mgp-logo.jpg"
                alt="MGP Investments"
                className="footer-logo"
              />
            </Link>

            <span className="footer-brand-label">
              PROPERTY DEVELOPMENT & INVESTMENT
            </span>

            <p className="footer-tagline">
              Creating quality residences for Lesotho.
            </p>

            <div className="footer-socials">

              <a
                href="https://www.instagram.com/mgpinvestments/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit MGP Investments on Instagram"
                className="footer-social-link"
              >
                <InstagramIcon />
              </a>

              <a
                href="https://www.facebook.com/mgpinvestments/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit MGP Investments on Facebook"
                className="footer-social-link"
              >
                <FacebookIcon />
              </a>

            </div>

          </div>

          {/* EXPLORE */}

          <div className="footer-column">

            <h3 className="footer-heading">
              Explore
            </h3>

            <ul className="footer-link-list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="footer-link"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* CONTACT */}

          <div className="footer-column footer-contact-column">

            <h3 className="footer-heading">
              Get in touch
            </h3>

            <div className="footer-contact-list">

              <a
                href="tel:+26667833015"
                className="footer-contact-item"
              >
                <span className="footer-contact-icon">
                  <Phone size={15} />
                </span>

                <span>+266 6783 3015</span>
              </a>

              <a
                href="mailto:info@mgpinvestments.co.ls"
                className="footer-contact-item"
              >
                <span className="footer-contact-icon">
                  <Mail size={15} />
                </span>

                <span>info@mgpinvestments.co.ls</span>
              </a>

              <div className="footer-contact-item footer-address">

                <span className="footer-contact-icon">
                  <MapPin size={15} />
                </span>

                <span>
                  Green City, Kofi Annan Road,
                  Ha Pena-pena, Ha Abia,
                  Maseru, Lesotho
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* FOOTER BOTTOM */}

        <div className="footer-lower">

          <div className="footer-copyright">
            <span className="footer-copyright-symbol">©</span>
            <span>{currentYear} MGP Investments.</span>
            <span>All rights reserved.</span>
          </div>

          <div className="footer-legal-links">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="footer-back-to-top"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              });
            }}
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={15} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;

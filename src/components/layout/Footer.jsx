
import { Link } from 'react-router-dom';

import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
} from 'lucide-react';

import './Footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Investments', to: '/investments' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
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
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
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

      <div className="footer-background-grid" aria-hidden="true" />
      <div className="footer-background-glow" aria-hidden="true" />

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-main">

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
              Providing quality residences for Lesotho.
              <span>Your housing solution.</span>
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


          {/* QUICK LINKS */}

          <div className="footer-column">

            <div className="footer-column-heading">
              <span className="footer-column-index">01</span>
              <h3>Explore</h3>
            </div>

            <ul className="footer-link-list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="footer-link">
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>

          </div>


          {/* LEGAL */}

          <div className="footer-column footer-legal-column">

            <div className="footer-column-heading">
              <span className="footer-column-index">02</span>
              <h3>Information</h3>
            </div>

            <ul className="footer-link-list">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="footer-link">
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="footer-legal-note">
              <span className="footer-note-line" />
              <p>
                Building with intention.
                <br />
                Investing in possibility.
              </p>
            </div>

          </div>


          {/* CONTACT */}

          <div className="footer-column footer-contact-column">

            <div className="footer-column-heading">
              <span className="footer-column-index">03</span>
              <h3>Get in touch</h3>
            </div>

            <div className="footer-contact-list">

              <a
                href="tel:+26667833015"
                className="footer-contact-item"
              >
                <span className="footer-contact-icon">
                  <Phone size={16} strokeWidth={1.7} />
                </span>

                <span className="footer-contact-copy">
                  <span className="footer-contact-label">Call us</span>
                  <span className="footer-contact-value">
                    +266 6783 3015
                  </span>
                </span>

                <ArrowUpRight
                  size={15}
                  className="footer-contact-arrow"
                />
              </a>


              <a
                href="mailto:info@mgpinvestments.co.ls"
                className="footer-contact-item"
              >
                <span className="footer-contact-icon">
                  <Mail size={16} strokeWidth={1.7} />
                </span>

                <span className="footer-contact-copy">
                  <span className="footer-contact-label">Email us</span>
                  <span className="footer-contact-value">
                    info@mgpinvestments.co.ls
                  </span>
                </span>

                <ArrowUpRight
                  size={15}
                  className="footer-contact-arrow"
                />
              </a>


              <div className="footer-contact-item footer-address">

                <span className="footer-contact-icon">
                  <MapPin size={16} strokeWidth={1.7} />
                </span>

                <span className="footer-contact-copy">
                  <span className="footer-contact-label">Find us</span>

                  <span className="footer-contact-value">
                    Green City, Kofi Annan Road
                    <br />
                    Ha Pena-pena, Ha Abia
                    <br />
                    Maseru, Lesotho
                  </span>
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

          <div className="footer-credit">
            <span>Designed and developed with</span>
            <span className="footer-heart" aria-label="love">♥</span>
            <span>for MGP Investments.</span>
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

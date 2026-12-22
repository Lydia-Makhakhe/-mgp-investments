
import { Link, useLocation } from 'react-router-dom';

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';

import './LegalPages.css';

/* =========================================
   PRIVACY POLICY CONTENT
========================================= */

const privacySections = [
  {
    title: 'Information We Collect',
    paragraphs: [
      'We may collect information about you in various ways, including:',
    ],
    subsections: [
      {
        title: 'Personal Data',
        paragraphs: [
          'When you use our services, we may ask you to provide personal information such as:',
        ],
        list: [
          'Name',
          'Email address',
          'Phone number',
          'Mailing address',
          'Financial information (for transactions)',
        ],
      },
      {
        title: 'Usage Data',
        paragraphs: [
          'We may also collect information about how you access and use our website, including:',
        ],
        list: [
          'IP address',
          'Browser type',
          'Pages visited',
          'Time and date of your visit',
          'Time spent on pages',
          'Device information',
        ],
      },
    ],
  },
  {
    title: 'How We Use Your Information',
    paragraphs: [
      'We may use the information we collect for various purposes, including to:',
    ],
    list: [
      'Provide, maintain, and improve our services.',
      'Process transactions and send related information.',
      'Respond to your comments, questions, and requests.',
      'Send you technical notices, updates, security alerts, and support messages.',
      'Communicate with you about products, services, offers, and events.',
      'Monitor and analyze trends, usage, and activities in connection with our services.',
      'Detect, investigate, and prevent fraudulent transactions and other illegal activities.',
      'Personalize your experience on our website.',
    ],
  },
  {
    title: 'Disclosure of Your Information',
    paragraphs: [
      'We may share your information in the following situations:',
    ],
    list: [
      'With service providers who perform services on our behalf.',
      'To comply with legal obligations.',
      'To protect and defend our rights and property.',
      'With business partners with your consent.',
      'With third parties in connection with a business transaction.',
    ],
  },
  {
    title: 'Your Privacy Rights',
    paragraphs: [
      'Depending on your location, you may have certain rights regarding your personal information, including the right to:',
    ],
    list: [
      'Access your personal information.',
      'Correct inaccurate information.',
      'Delete your personal information.',
      'Object to the processing of your personal information.',
      'Receive a copy of your personal information in a structured, machine-readable format.',
    ],
    closing:
      'To exercise these rights, please contact us using the information provided in the Contact Us section.',
  },
  {
    title: 'Data Security',
    paragraphs: [
      'We implement appropriate technical and organizational measures to protect the security of your personal information. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the Last Updated date.',
      'You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.',
    ],
  },
];

/* =========================================
   TERMS OF SERVICE CONTENT
========================================= */

const termsSections = [
  {
    title: 'Communications',
    paragraphs: [
      'By creating an account or providing your contact information, you agree to receive communications from us, including emails, text messages, and phone calls related to your account, transactions, and our services.',
      'You can opt out of marketing communications at any time, but we may still send you administrative communications regarding your account or transactions.',
    ],
  },
  {
    title: 'Content',
    paragraphs: [
      'Our services may allow you to post, link, store, share, or otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the content you post and its legality, reliability, and appropriateness.',
      'By posting content, you grant us the right to use, modify, publicly perform, publicly display, reproduce, and distribute such content on and through our services. You retain any and all of your rights to any content you submit, post, or display and you are responsible for protecting those rights.',
    ],
  },
  {
    title: 'Accounts',
    paragraphs: [
      'When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.',
      'You are responsible for safeguarding the password that you use to access our services and for any activities or actions under your password. We encourage you to use a strong password and to sign out of your account at the end of each session.',
      'You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.',
    ],
  },
  {
    title: 'Intellectual Property',
    paragraphs: [
      'Our services and their original content, features, and functionality are and will remain the exclusive property of MGP Investments and its licensors. Our services are protected by copyright, trademark, and other laws.',
      'Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of MGP Investments.',
    ],
  },
  {
    title: 'Termination',
    paragraphs: [
      'We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.',
      'Upon termination, your right to use our services will immediately cease. If you wish to terminate your account, you may simply discontinue using our services or contact us to request account deletion.',
    ],
  },
  {
    title: 'Limitation of Liability',
    paragraphs: [
      'In no event shall MGP Investments, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:',
    ],
    list: [
      'Your access to or use of or inability to access or use our services.',
      'Any conduct or content of a third party on our services.',
      'Any content obtained from our services.',
      'Unauthorized access, use, or alteration of your transmissions or content.',
    ],
  },
  {
    title: 'Changes to Terms',
    paragraphs: [
      'We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page and updating the Last Updated date.',
      'Your continued use of our services after any such changes constitutes your acceptance of the new Terms. Please review these Terms periodically for changes.',
    ],
  },
];

/* =========================================
   REUSABLE LEGAL SECTION
========================================= */

function LegalSection({ section, index }) {
  return (
    <section
      className="legal-section"
      id={`section-${index}`}
    >
      <div className="legal-section-index">
        <span>{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="legal-section-content">
        <h2>{section.title}</h2>

        {section.paragraphs?.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>
            {paragraph}
          </p>
        ))}

        {section.subsections?.map((subsection, subsectionIndex) => (
          <div
            className="legal-subsection"
            key={subsectionIndex}
          >
            <h3>{subsection.title}</h3>

            {subsection.paragraphs?.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>
                {paragraph}
              </p>
            ))}

            {subsection.list && (
              <ul>
                {subsection.list.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {section.list && (
          <ul>
            {section.list.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        )}

        {section.closing && (
          <p className="legal-section-closing">
            {section.closing}
          </p>
        )}
      </div>
    </section>
  );
}

/* =========================================
   CONTACT INFORMATION
========================================= */

function LegalContact({ documentType }) {
  return (
    <section className="legal-contact">
      <div className="legal-section-index">
        <span>✳</span>
      </div>

      <div className="legal-section-content">
        <span className="legal-contact-eyebrow">
          MGP INVESTMENTS
        </span>

        <h2>Contact Us</h2>

        <p>
          If you have any questions about our{' '}
          {documentType}, please contact us using the details below.
        </p>

        <div className="legal-contact-card">

          <div className="legal-contact-brand">
            <span className="legal-contact-mark">MGP</span>

            <div>
              <strong>MGP Investments</strong>
              <span>Property Development & Investment</span>
            </div>
          </div>

          <div className="legal-contact-divider" />

          <address>
            Green City, Kofi Annan Road
            <br />
            Ha Pena-pena, Ha Abia
            <br />
            Maseru, Lesotho
          </address>

          <div className="legal-contact-links">
            <a href="mailto:info@mgpinvestments.co.ls">
              info@mgpinvestments.co.ls
              <ArrowUpRight size={14} />
            </a>

            <a href="tel:+26667833015">
              +266 6783 3015
              <ArrowUpRight size={14} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

/* =========================================
   LEGAL PAGES
========================================= */

function LegalPages() {
  const location = useLocation();

  const isPrivacy = location.pathname === '/privacy';

  const title = isPrivacy
    ? 'Privacy Policy'
    : 'Terms of Service';

  const description = isPrivacy
    ? 'How we collect, use and safeguard your information.'
    : 'The terms and conditions governing your use of our website and services.';

  const documentType = isPrivacy
    ? 'Privacy Policy'
    : 'Terms of Service';

  const sections = isPrivacy
    ? privacySections
    : termsSections;

  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <main className="legal-page" id="top">

      <div className="legal-page-inner">

        {/* PAGE NAVIGATION */}

        <div className="legal-topbar">
          <Link
            to="/"
            className="legal-back-link"
          >
            <ArrowLeft size={15} strokeWidth={1.7} />
            <span>Return to website</span>
          </Link>

          <span className="legal-topbar-label">
            MGP INVESTMENTS
          </span>
        </div>

        {/* PAGE HEADER */}

        <header className="legal-header">

          <div className="legal-header-content">

            <span className="legal-eyebrow">
              <span className="legal-eyebrow-line" />
              LEGAL INFORMATION
            </span>

            <h1>{title}</h1>

            <p className="legal-description">
              {description}
            </p>

            <div className="legal-updated">
              <span>LAST UPDATED</span>
              <strong>27 JANUARY 2026</strong>
            </div>

          </div>

          <div className="legal-header-aside">
            <span className="legal-aside-index">
              MGP / LEGAL
            </span>

            <span className="legal-aside-line" />

            <span className="legal-aside-caption">
              PROPERTY DEVELOPMENT
              <br />
              & INVESTMENT
            </span>
          </div>

          <span
            className="legal-header-watermark"
            aria-hidden="true"
          >
            M
          </span>

          <span
            className="legal-header-orbit"
            aria-hidden="true"
          />

        </header>

        {/* DOCUMENT */}

        <div className="legal-document">

          {/* INTRODUCTION */}

          <section className="legal-introduction">

            <div className="legal-section-index">
              <span>01</span>
            </div>

            <div className="legal-section-content">

              <span className="legal-intro-eyebrow">
                {isPrivacy ? 'YOUR INFORMATION' : 'OUR AGREEMENT'}
              </span>

              <h2>Introduction</h2>

              {isPrivacy ? (
                <>
                  <p>
                    MGP Investments (&quot;we,&quot; &quot;our,&quot; or
                    &quot;us&quot;) is committed to protecting your privacy.
                    This Privacy Policy explains how we collect, use, disclose,
                    and safeguard your information when you visit our website
                    or use our services.
                  </p>

                  <p>
                    Please read this Privacy Policy carefully. By accessing or
                    using our services, you acknowledge that you have read,
                    understood, and agree to be bound by all the terms outlined
                    in this Privacy Policy.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Welcome to MGP Investments. These Terms of Service
                    (&quot;Terms&quot;) govern your use of our website and
                    services. By accessing or using our services, you agree to
                    be bound by these Terms.
                  </p>

                  <p>
                    Please read these Terms carefully before using our
                    services. If you do not agree with any part of these
                    Terms, you may not use our services.
                  </p>
                </>
              )}

            </div>

          </section>

          {/* DOCUMENT SECTIONS */}

          {sections.map((section, index) => (
            <LegalSection
              key={section.title}
              section={section}
              index={index + 1}
            />
          ))}

          {/* CONTACT */}

          <LegalContact documentType={documentType} />

        </div>

        {/* DOCUMENT FOOTER */}

        <footer className="legal-footer">

          <div className="legal-footer-copyright">
            <span>© {currentYear} MGP Investments</span>
            <span>All rights reserved.</span>
          </div>

          <div className="legal-footer-links">
            <Link
              to="/privacy"
              aria-current={isPrivacy ? 'page' : undefined}
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              aria-current={!isPrivacy ? 'page' : undefined}
            >
              Terms of Service
            </Link>
          </div>

          <button
            type="button"
            className="legal-back-to-top"
            onClick={scrollToTop}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>

        </footer>

      </div>

    </main>
  );
}

export default LegalPages;

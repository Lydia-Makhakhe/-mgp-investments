import { useState } from 'react';

import {
  ArrowUpRight,
  ArrowRight,
  Eye,
  Target,
  Award,
  Lightbulb,
  BriefcaseBusiness,
} from 'lucide-react';

import './About.css';

/* =========================================
   COMPANY STATISTICS
========================================= */

const companyStats = [
  { figure: '5+', label: 'Years Experience' },
  { figure: '100%', label: 'Client Satisfaction' },
  { figure: '50M+', label: 'Project Value' },
];

/* =========================================
   COMPANY VALUES
========================================= */

const companyValues = [
  {
    title: 'Vision',
    description:
      "To be the leading force in transforming Lesotho's real estate landscape through innovative development.",
    icon: Eye,
  },
  {
    title: 'Mission',
    description:
      'Creating sustainable, high-quality housing solutions that enhance communities and deliver value.',
    icon: Target,
  },
  {
    title: 'Excellence',
    description:
      'Committed to the highest standards in every aspect of our development and construction process.',
    icon: Award,
  },
  {
    title: 'Innovation',
    description:
      'Embracing modern technologies and sustainable practices to create future-proof developments.',
    icon: Lightbulb,
  },
];

/* =========================================
   LEADERSHIP TEAM
========================================= */

const teamMembers = [
  {
    name: 'Tanay Patel',
    role: 'Managing Director',
    image: '/images/About%20section/tanay.png',
    profile:
      'A project management professional with five years of experience in construction and estate management. Tanay oversees residential and commercial developments, infrastructure projects, procurement and regulatory processes.',
    experience: [
      'Project execution and construction management',
      'Procurement, regulatory compliance and estate operations',
      'Management of projects including Botho University and major road construction',
    ],
  },
  {
    name: 'Thabo Mphana',
    role: 'Founder & Director',
    image: '/images/About%20section/thabo.png',
    profile:
      'The founder driving MGP Investments’ vision and strategic growth. Since establishing the company in 2020, Thabo has helped deliver over 15 residential homes and lead its expansion into commercial and mixed-use developments.',
    experience: [
      'Public management, governance and construction project management',
      'Investment strategy and financial structuring',
      'Residential, commercial and mixed-use development',
    ],
  },
  {
    name: 'Tšepo Mphana',
    role: 'Real Estate Developer',
    image: '/images/About%20section/tsepo.png',
    profile:
      'A real estate developer with over five years of experience in procurement, project management and sales. Tšepo contributes to MGP’s growth by identifying opportunities and securing high-value investments.',
    experience: [
      'Real estate procurement and project management',
      'Sales and investment opportunity identification',
      'Development coordination and relationships with industry professionals, suppliers and investors',
    ],
  },
];

/* =========================================
   LEADERSHIP CARD
========================================= */

function TeamCard({ member }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleCard = () => {
    setIsFlipped((current) => !current);
  };

  return (
    <article
      className={`about-team-card ${isFlipped ? 'is-flipped' : ''}`}
    >
      <button
        type="button"
        className="about-team-card-button"
        onClick={toggleCard}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `Return to ${member.name}'s portrait`
            : `View ${member.name}'s leadership profile`
        }
      >
        <span className="about-team-card-inner">

          {/* CARD FRONT */}

          <span
            className="about-team-card-front"
            aria-hidden={isFlipped}
          >
            <span className="about-team-card-portrait">
              <img
                src={member.image}
                alt={member.name}
                className="about-team-image"
                loading="lazy"
              />
            </span>

            <span className="about-team-card-info">
              <span className="about-team-member-details">
                <span className="about-team-member-name">
                  {member.name}
                </span>

                <span className="about-team-member-role">
                  {member.role}
                </span>
              </span>

              <span className="about-team-card-action" aria-hidden="true">
                <ArrowRight size={23} strokeWidth={1.5} />
              </span>
            </span>
          </span>

          {/* CARD BACK */}

          <span
            className="about-team-card-back"
            aria-hidden={!isFlipped}
          >
            <span className="about-team-back-heading">
              <span className="about-team-back-name">
                {member.name}
              </span>

              <span className="about-team-back-role">
                {member.role}
              </span>
            </span>

            <span className="about-team-back-divider" />

            <span className="about-team-back-description">
              {member.profile}
            </span>

            <span className="about-team-experience">
              <span className="about-team-experience-heading">
                <BriefcaseBusiness
                  size={17}
                  strokeWidth={1.8}
                />

                <span>Experience & Expertise</span>
              </span>

              <span className="about-team-highlights">
                {member.experience.map((item) => (
                  <span
                    className="about-team-highlight"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </span>
            </span>

            <span className="about-team-back-footer">
              <span>RETURN TO PORTRAIT</span>
              <ArrowUpRight size={16} strokeWidth={1.7} />
            </span>
          </span>

        </span>
      </button>
    </article>
  );
}

/* =========================================
   ABOUT PAGE
========================================= */

function About() {
  return (
    <main className="about-page" id="about-top">

      {/* ABOUT MGP INVESTMENTS */}

      <section className="about-hero">
        <div className="about-hero-container">
          <div className="about-hero-content">
            <span className="about-eyebrow">
              <span className="about-eyebrow-line" />
              ABOUT MGP INVESTMENTS
            </span>

            <h1>
              Building more than properties.
              <span> Creating possibilities.</span>
            </h1>

            <p>
              We are a forward-thinking real estate development
              company dedicated to creating innovative, sustainable
              and high-quality housing solutions in Lesotho.
            </p>

            <a href="#our-story" className="about-hero-link">
              Discover MGP
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="about-hero-visual">
            <div className="about-hero-image-wrap">
              <img
                src="/images/About%20section/the-team.jpg"
                alt="The MGP Investments team"
                className="about-hero-image"
              />
            </div>

            <div className="about-hero-image-caption">
              <span>THE PEOPLE BEHIND MGP</span>
              <span className="about-hero-caption-line" />
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}

      <section className="about-overview" id="our-story">
        <div className="about-section-container">
          <div className="about-overview-grid">
            <div className="about-overview-heading">
              <span className="about-eyebrow">
                <span className="about-eyebrow-line" />
                WHO WE ARE
              </span>

              <h2>
                A vision for
                <span> better living.</span>
              </h2>

              <div
                className="about-overview-coordinate"
                aria-hidden="true"
              >
                <span>MG</span>
                <span>PROPERTY & DEVELOPMENT</span>
              </div>
            </div>

            <div className="about-overview-copy">
              <span
                className="about-overview-copy-index"
                aria-hidden="true"
              >
                OUR APPROACH
              </span>

              <p>
                MGP Investments is a forward-thinking real estate
                development company dedicated to creating innovative,
                sustainable and high-quality housing solutions in
                Lesotho.
              </p>

              <p>
                Our mission is to transform the real estate landscape
                through strategic development, cutting-edge construction
                technologies and an unwavering commitment to excellence.
              </p>
            </div>
          </div>

          <div className="about-stats">
            {companyStats.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <span className="about-stat-number">
                  {stat.figure}
                </span>

                <span className="about-stat-label">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="about-overview-orbit about-overview-orbit-one"
          aria-hidden="true"
        />

        <div
          className="about-overview-orbit about-overview-orbit-two"
          aria-hidden="true"
        />

        <span className="about-overview-side-label" aria-hidden="true">
          DEVELOPING WITH PURPOSE
        </span>
      </section>

      {/* THE PEOPLE BEHIND MGP */}

      <section className="about-team" id="our-team">
        <div className="about-section-container">
          <div className="about-team-heading">
            <div>
              <span className="about-eyebrow">
                <span className="about-eyebrow-line" />
                THE PEOPLE BEHIND MGP
              </span>

              <h2>
                Meet the people
                <span> behind the vision.</span>
              </h2>
            </div>

            <div className="about-team-intro">
              <p>
                Strong developments begin with people who understand
                the work behind them. Get to know the leadership,
                experience and expertise guiding MGP Investments.
              </p>
            </div>
          </div>

          <div className="about-team-grid">
            {teamMembers.map((member) => (
              <TeamCard member={member} key={member.name} />
            ))}
          </div>
        </div>
      </section>

      {/* WHAT GUIDES US */}

      <section className="about-values" id="our-values">
        <div className="about-section-container">
          <div className="about-values-heading">
            <div>
              <span className="about-eyebrow">
                <span className="about-eyebrow-line" />
                WHAT GUIDES US
              </span>

              <h2>
                Our values.
                <span> Our direction.</span>
              </h2>
            </div>

            <p>
              The principles behind how we think, build and create
              opportunities shape every part of our work.
            </p>
          </div>

          <div className="about-values-grid">
            {companyValues.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  className="about-value-card"
                  key={value.title}
                >
                  <div className="about-value-icon">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <div className="about-value-card-content">
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>

                  <span className="about-value-accent" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT INVITATION */}

      <section className="about-contact">
        <div className="about-contact-container">
          <div className="about-contact-content">
            <span className="about-contact-eyebrow">
              LET’S BUILD SOMETHING MEANINGFUL
            </span>

            <h2>
              Have a vision?
              <span> Let’s bring it to life.</span>
            </h2>

            <p>
              Whether you are exploring a development opportunity,
              seeking a strategic partnership or simply want to learn
              more about MGP Investments, we would be glad to hear
              from you.
            </p>
          </div>

          <a href="/contact" className="about-contact-button">
            <span>Make an Enquiry</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}

export default About;
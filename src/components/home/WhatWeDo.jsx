
import { useState } from 'react';

import {
  ArrowUpRight,
  Building2,
  Handshake,
  TrendingUp,
  Leaf,
  RotateCw,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './WhatWeDo.css';

/* =========================================
   MGP INVESTMENTS
   SERVICES AND COMPANY OVERVIEW
   ARCHITECTURAL EDITORIAL DIRECTION
========================================= */

const services = [
  {
    number: '01',
    title: 'Property Development',
    description: 'End-to-end development solutions.',
    icon: Building2,
    details:
      'End-to-end development of residential and commercial properties, from land acquisition to final construction.',
    points: [
      'Site Selection & Analysis',
      'Architectural Planning',
      'Construction Management',
      'Quality Assurance',
    ],
    image: '/images/WhatWeDo%20section/property-development.jpg',
    imageAlt: 'Residential and commercial property development',
  },
  {
    number: '02',
    title: 'Strategic Partnerships',
    description: 'Strong industry collaborations.',
    icon: Handshake,
    details:
      'Successful property development relies on the right expertise. MGP works with experienced professionals and industry partners to bring projects together efficiently.',
    points: [
      'Collaboration with architects and engineers',
      'Engagement with experienced contractors',
      'Coordinated project delivery',
    ],
    image: '/images/WhatWeDo%20section/strategic-partnerships.jpg',
    imageAlt:
      'Property development professionals collaborating on building plans',
  },
  {
    number: '03',
    title: 'Investment Planning',
    description: 'Strategic real estate opportunities.',
    icon: TrendingUp,
    details:
      'MGP identifies strategic investment opportunities in real estate development projects with strong growth potential. Market insights and careful planning help inform investment decisions.',
    points: [
      'Market Analysis',
      'Investment Strategy',
      'Risk Management',
      'Portfolio Planning',
    ],
    image: '/images/WhatWeDo%20section/investment-planning.jpg',
    imageAlt: 'Property investment planning and development analysis',
  },
  {
    number: '04',
    title: 'Sustainable Building',
    description: 'Innovative construction solutions.',
    icon: Leaf,
    details:
      'MGP explores innovative construction techniques, including polystyrene panel technology, to support efficient and sustainable building while considering affordability and long-term performance.',
    points: [
      'Modern Building Methods',
      'Sustainable Materials',
      'Energy Efficiency',
      'Cost Optimization',
    ],
    image: '/images/WhatWeDo%20section/sustainable-building.jpg',
    imageAlt: 'Modern sustainable construction and building materials',
  },
];

const companyHighlights = [
  {
    figure: '8 Figure',
    description: 'Real Estate Business',
  },
  {
    figure: '5+',
    description: 'Years Experience',
  },
  {
    figure: '100%',
    description: 'Client Satisfaction',
  },
];

const companyPrinciples = [
  {
    number: '01',
    title: 'Considered Planning',
    description:
      'Every development begins with careful consideration of the site, project requirements and the needs of its intended occupants.',
  },
  {
    number: '02',
    title: 'Collaborative Delivery',
    description:
      'We bring together relevant professionals, technical expertise and industry partners to coordinate each stage of a project.',
  },
  {
    number: '03',
    title: 'Long-Term Value',
    description:
      'We look beyond the immediate build, considering practicality, durability and the lasting value a development can bring.',
  },
];


/* =========================================
   SERVICE CARD
========================================= */

function ServiceCard({ service }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const Icon = service.icon;

  const toggleCard = () => {
    setIsFlipped((current) => !current);
  };

  return (
    <article
      className={`service-card ${
        isFlipped ? 'is-flipped' : ''
      }`}
    >
      <button
        type="button"
        className={`service-card-inner ${
          isFlipped ? 'is-flipped' : ''
        }`}
        onClick={toggleCard}
        aria-pressed={isFlipped}
        aria-label={`${service.title}. ${
          isFlipped
            ? 'Return to service overview'
            : 'Explore service details'
        }`}
      >
        {/* FRONT OF CARD */}

        <div
          className="service-card-face service-card-front"
          aria-hidden={isFlipped}
        >
          {service.image && (
            <>
              <img
                className="service-front-image"
                src={service.image}
                alt=""
                aria-hidden="true"
              />

              <div className="service-front-overlay" />

              <div
                className="service-front-highlight"
                aria-hidden="true"
              />
            </>
          )}

          <div className="service-card-top">
            <span className="service-number">
              {service.number}
            </span>

            <div className="service-icon">
              <Icon size={23} strokeWidth={1.5} />
            </div>
          </div>

          <div className="service-card-content">
            <span className="service-card-category">
              MGP / SERVICES
            </span>

            <h3>{service.title}</h3>

            <p>{service.description}</p>
          </div>

          <div className="service-card-bottom">
            <span className="service-accent" />

            <span className="service-interaction-cue">
              <span>EXPLORE</span>

              <span className="interaction-arrow">
                <ArrowUpRight size={17} />
              </span>
            </span>
          </div>
        </div>


        {/* BACK OF CARD */}

        <div
          className="service-card-face service-card-back"
          aria-hidden={!isFlipped}
        >
          <div className="service-card-back-top">
            <span className="service-number">
              {service.number}
            </span>

            <span className="service-back-label">
              SERVICE OVERVIEW
            </span>
          </div>

          <div className="service-card-back-content">
            <h3>{service.title}</h3>

            <p>{service.details}</p>

            <span className="service-back-divider" />

            <span className="service-back-list-label">
              WHAT WE OFFER
            </span>

            <ul>
              {service.points.map((point) => (
                <li key={point}>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="service-card-bottom service-card-back-bottom">
            <span className="service-accent" />

            <span
              className="service-return-cue"
              aria-hidden="true"
            >
              <RotateCw size={17} />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}


/* =========================================
   COMPANY HIGHLIGHTS
========================================= */

function CompanyHighlights() {
  return (
    <div
      className="company-highlights"
      aria-label="MGP company highlights"
    >
      <div className="highlights-track">
        {/* ORIGINAL SET */}

        <div className="highlights-group">
          {companyHighlights.map((highlight) => (
            <div
              className="highlight-item"
              key={highlight.description}
            >
              <span className="highlight-number">
                {highlight.figure}
              </span>

              <span className="highlight-description">
                {highlight.description}
              </span>
            </div>
          ))}
        </div>

        {/* IDENTICAL DUPLICATE FOR SEAMLESS LOOP */}

        <div
          className="highlights-group"
          aria-hidden="true"
        >
          {companyHighlights.map((highlight) => (
            <div
              className="highlight-item"
              key={highlight.description}
            >
              <span className="highlight-number">
                {highlight.figure}
              </span>

              <span className="highlight-description">
                {highlight.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


/* =========================================
   WHAT WE DO
========================================= */

function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="what-we-do"
    >
      {/* AMBIENT BACKGROUND DETAILS */}

      <div
        className="what-we-do-background"
        aria-hidden="true"
      />

      <div
        className="what-we-do-orb"
        aria-hidden="true"
      />

      <div className="what-we-do-container">
        {/* SECTION INTRODUCTION */}

        <div className="services-heading">
          <div className="section-eyebrow">
            <span className="section-eyebrow-line" />
            WHAT WE DO
          </div>

          <div className="services-heading-content">
            <h2>
              Thoughtful development.
              <br />
              <span>Meaningful value.</span>
            </h2>

            <p>
              We identify, plan, and execute real estate projects
              for modern homeowners and investors. By combining
              industry expertise with innovation, we create
              opportunities that deliver lasting value.
            </p>
          </div>
        </div>


        {/* OUR SERVICES */}

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.number}
              service={service}
            />
          ))}
        </div>


        {/* COMPANY OVERVIEW */}

        <div className="company-overview">
          {/* COMPANY FIGURES */}

          <div className="company-overview-heading">
            <span className="overview-eyebrow">
              MGP AT A GLANCE
            </span>

            <span className="overview-heading-line" />

            <span className="overview-heading-index" />
          </div>

          <CompanyHighlights />


          {/* COMPANY PRINCIPLES */}

          <div className="company-approach">
            <div className="approach-heading">
              <div className="overview-heading-content">
                <span className="overview-eyebrow">
                  THE MGP APPROACH
                </span>

                <h3 className="overview-title">
                  Good development starts with
                  <br />
                  <span>considered decisions.</span>
                </h3>
              </div>

              <p className="overview-intro">
                We believe successful property development takes more
                than building structures. It requires thoughtful
                planning, the right people and a clear understanding
                of the value a project should create.
              </p>
            </div>

            <div className="company-principles">
              {companyPrinciples.map((principle) => (
                <article
                  className="principle-item"
                  key={principle.number}
                >
                  <span className="principle-number">
                    {principle.number}
                  </span>

                  <h4>{principle.title}</h4>

                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>


          {/* PARTNERSHIP INVITATION */}

          <div className="overview-invitation">
            <div
              className="invitation-decoration"
              aria-hidden="true"
            />

            <div className="invitation-content">
              <span className="invitation-label">
                LET'S BUILD SOMETHING MEANINGFUL
              </span>

              <h3>
                Have a property vision in mind?
              </h3>

              <p>
                Let's start a conversation about your home,
                investment, or potential partnership.
              </p>
            </div>

            <Link
              to="/contact"
              className="services-cta-button"
            >
              Partner with Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatWeDo;

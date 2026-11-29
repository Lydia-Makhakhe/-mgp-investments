
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import './Hero.css';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-background-detail" aria-hidden="true" />

      <div className="hero-container">

        {/* HERO CONTENT */}

        <div className="hero-content">

          <span className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            MGP INVESTMENTS
            <span className="hero-eyebrow-divider">/</span>
            LESOTHO
          </span>

          <h1>
            Creating quality
            <br />
            <span>residences</span>
            <br />
            for Lesotho.
          </h1>

          <p className="hero-description">
            Thoughtful development, meaningful property investments
            and strategic partnerships, shaped around the places
            people live and the communities they belong to.
          </p>

          <div className="hero-positioning">
            <span>PROPERTY DEVELOPMENT</span>
            <span className="hero-positioning-dot" />
            <span>INVESTMENT</span>
            <span className="hero-positioning-dot" />
            <span>PARTNERSHIPS</span>
          </div>

          <div className="hero-actions">

            <Link
              to="/contact"
              className="hero-button-primary"
            >
              Partner with Us
              <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/projects"
              className="hero-button-secondary"
            >
              Explore Our Projects
              <span className="hero-button-arrow">
                <ArrowUpRight size={17} />
              </span>
            </Link>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="hero-visual">

          <div className="hero-image-frame">

            <img
              src="/images/Hero%20section/hero-image.jpg"
              alt="Contemporary residential architecture surrounded by landscaping"
              className="hero-image"
            />

            <div className="hero-image-overlay" />

            <div className="hero-image-caption">

              <span className="hero-caption-label">
                OUR VISION
              </span>

              <p>
                Modern living.
                <br />
                Lasting value.
              </p>

            </div>

          </div>

          <div className="hero-image-decoration" />

        </div>

      </div>


      {/* SCROLL CUE */}

      <Link
        to="/#what-we-do"
        className="hero-scroll"
      >
        <span>DISCOVER MGP</span>
        <ArrowDownRight size={17} />
      </Link>

    </section>
  );
}

export default Hero;


import {
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Hero.css';

/* =========================================
   MGP INVESTMENTS
   HOMEPAGE HERO
   ARCHITECTURAL EDITORIAL DIRECTION
========================================= */

function Hero() {
  return (
    <section className="hero">

      {/* BACKGROUND DETAIL */}

      <div
        className="hero-background-detail"
        aria-hidden="true"
      />

      <div
        className="hero-background-orb"
        aria-hidden="true"
      />

      {/* MAIN HERO LAYOUT */}

      <div className="hero-container">

        {/* HERO CONTENT */}

        <div className="hero-content">

          <span className="hero-eyebrow">
            <span className="hero-eyebrow-line" />

            MGP INVESTMENTS

            <span className="hero-eyebrow-divider">
              /
            </span>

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

          {/* POSITIONING */}

          <div className="hero-positioning">

            <span>PROPERTY DEVELOPMENT</span>

            <span
              className="hero-positioning-dot"
              aria-hidden="true"
            />

            <span>INVESTMENT</span>

            <span
              className="hero-positioning-dot"
              aria-hidden="true"
            />

            <span>PARTNERSHIPS</span>

          </div>

          {/* CALLS TO ACTION */}

          <div className="hero-actions">

            <Link
              to="/contact"
              className="hero-button-primary"
            >
              <span>Partner with Us</span>

              <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/projects"
              className="hero-button-secondary"
            >
              <span>Explore Our Projects</span>

              <span className="hero-button-arrow">
                <ArrowUpRight size={17} />
              </span>
            </Link>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="hero-visual">

          {/* WARM SHADOW / OFFSET DEPTH */}

          <div
            className="hero-image-shadow"
            aria-hidden="true"
          />

          <div className="hero-image-frame">

            <img
              src="/images/Hero%20section/hero-image.jpg"
              alt="Contemporary residential architecture surrounded by landscaping"
              className="hero-image"
            />

            <div
              className="hero-image-overlay"
              aria-hidden="true"
            />

            {/* IMAGE TOP DETAIL */}

            <div className="hero-image-topline">

              <span className="hero-image-topline-label">
                MGP
              </span>

            </div>


            {/* IMAGE CAPTION */}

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


          {/* IMAGE BASE DETAIL */}

          <div
            className="hero-image-base"
            aria-hidden="true"
          />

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

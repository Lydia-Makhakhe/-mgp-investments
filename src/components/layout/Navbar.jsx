
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

import {
  Home,
  Building2,
  Layers3,
  Info,
  ChevronsLeft,
  ChevronsRight,
  Menu,
  X,
} from 'lucide-react';

import './Navbar.css';


/* =========================================
   NAVIGATION CONFIGURATION
========================================= */

const navigationLinks = [
  {
    label: 'Home',
    href: '/',
    icon: Home,
    end: true,
  },
  {
    label: 'Services',
    href: '/#what-we-do',
    icon: Layers3,
  },
  {
    label: 'About Us',
    href: '/about',
    icon: Info,
  },
  {
    label: 'Our Projects',
    href: '/projects',
    icon: Building2,
  },
];


/* =========================================
   NAVBAR COMPONENT
========================================= */

function Navbar({ collapsed, onToggle }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* =====================================
          MOBILE TOP BAR
      ===================================== */}

      <div className="mobile-topbar">

        <Link
          to="/"
          className="mobile-brand"
          onClick={closeMobileMenu}
          aria-label="MGP Investments home"
        >
          <img
            src="/images/mgp-logo.jpg"
            alt="MGP Investments"
          />
        </Link>

        <button
          type="button"
          className={`mobile-menu-toggle ${
            mobileOpen ? 'is-open' : ''
          }`}
          onClick={() => setMobileOpen((previous) => !previous)}
          aria-label={
            mobileOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X size={22} strokeWidth={1.8} />
          ) : (
            <Menu size={22} strokeWidth={1.8} />
          )}
        </button>

      </div>


      {/* =====================================
          MOBILE BACKDROP
      ===================================== */}

      {mobileOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        />
      )}


      {/* =====================================
          MAIN SIDEBAR
      ===================================== */}

      <aside
        className={`sidebar ${
          collapsed ? 'sidebar-collapsed' : ''
        } ${mobileOpen ? 'sidebar-mobile-open' : ''}`}
        aria-label="Main navigation"
      >

        {/* =================================
            BRAND AREA
        ================================= */}

        <div className="sidebar-top">

          <Link
            to="/"
            className="sidebar-brand"
            onClick={closeMobileMenu}
            aria-label="MGP Investments home"
          >
            <span className="sidebar-logo-stage">
              <span className="sidebar-logo-glow" />

              <img
                src="/images/mgp-logo.jpg"
                alt="MGP Investments"
                className="sidebar-logo"
              />
            </span>
          </Link>


          {/* COLLAPSE CONTROL */}

          <button
            type="button"
            className="sidebar-collapse-toggle"
            onClick={onToggle}
            aria-label={
              collapsed
                ? 'Expand sidebar'
                : 'Collapse sidebar'
            }
            title={
              collapsed
                ? 'Expand sidebar'
                : 'Collapse sidebar'
            }
          >
            {collapsed ? (
              <ChevronsRight
                size={21}
                strokeWidth={1.8}
              />
            ) : (
              <ChevronsLeft
                size={21}
                strokeWidth={1.8}
              />
            )}
          </button>

        </div>


        {/* =================================
            NAVIGATION INTRODUCTION
        ================================= */}

        <div className="sidebar-section-heading">

          <span className="sidebar-section-line" />

          <span className="sidebar-section-label">
            EXPLORE MGP
          </span>

        </div>


        {/* =================================
            NAVIGATION LINKS
        ================================= */}

        <nav className="sidebar-navigation">

          {navigationLinks.map((item) => {
            const Icon = item.icon;

            if (item.href === '/#what-we-do') {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className="sidebar-link"
                  onClick={closeMobileMenu}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="sidebar-link-icon">
                    <Icon
                      size={20}
                      strokeWidth={1.65}
                    />
                  </span>

                  <span className="sidebar-link-label">
                    {item.label}
                  </span>

                  <span className="sidebar-link-glow" />
                </Link>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.href}
                end={item.end}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
                onClick={closeMobileMenu}
                title={collapsed ? item.label : undefined}
              >
                <span className="sidebar-link-icon">
                  <Icon
                    size={20}
                    strokeWidth={1.65}
                  />
                </span>

                <span className="sidebar-link-label">
                  {item.label}
                </span>

                <span className="sidebar-link-glow" />

                <span className="sidebar-active-indicator" />
              </NavLink>
            );
          })}

        </nav>


        {/* =================================
            SIDEBAR FOOTER
        ================================= */}

        <div className="sidebar-bottom">

          <div className="sidebar-divider" />


          {/* BRAND STATEMENT */}

          <div className="sidebar-note">

            <span className="sidebar-note-label">
              OUR PERSPECTIVE
            </span>

            <p>
              Building with intention.
              <br />
              Investing in possibility.
            </p>

            <span className="sidebar-note-accent" />

          </div>


          {/* COPYRIGHT */}

          <div className="sidebar-copyright">
            <span className="sidebar-copyright-symbol">
              ©
            </span>

            <span>
              MGP INVESTMENTS
            </span>
          </div>

        </div>

      </aside>
    </>
  );
}

export default Navbar;

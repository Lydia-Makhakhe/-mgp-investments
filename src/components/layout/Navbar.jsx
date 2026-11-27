
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

import {
  Home,
  Building2,
  Layers3,
  Info,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';

import './Navbar.css';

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

function Navbar({ collapsed, onToggle }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile navigation bar */}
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
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((previous) => !previous)}
          aria-label={
            mobileOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${
          collapsed ? 'sidebar-collapsed' : ''
        } ${mobileOpen ? 'sidebar-mobile-open' : ''}`}
      >
        <div className="sidebar-top">
          <Link
            to="/"
            className="sidebar-brand"
            onClick={closeMobileMenu}
            aria-label="MGP Investments home"
          >
            <img
              src="/images/mgp-logo.jpg"
              alt="MGP Investments"
              className="sidebar-logo"
            />
          </Link>

          <button
            type="button"
            className="sidebar-collapse-toggle"
            onClick={onToggle}
            aria-label={
              collapsed ? 'Expand sidebar' : 'Collapse sidebar'
            }
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>

        <div className="sidebar-section-label">
          NAVIGATION
        </div>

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
                    <Icon size={19} strokeWidth={1.7} />
                  </span>

                  <span className="sidebar-link-label">
                    {item.label}
                  </span>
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
                  <Icon size={19} strokeWidth={1.7} />
                </span>

                <span className="sidebar-link-label">
                  {item.label}
                </span>

                <span className="sidebar-active-indicator" />
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-divider" />

          <div className="sidebar-note">
            <span className="sidebar-note-label">
              OUR PERSPECTIVE
            </span>

            <p>
              Building with intention.
              <br />
              Investing in possibility.
            </p>
          </div>

          <Link
            to="/#what-we-do"
            className="sidebar-enquiry"
            onClick={closeMobileMenu}
            title={collapsed ? 'Explore our services' : undefined}
          >
            <span className="sidebar-enquiry-icon">
              <ArrowUpRight size={18} />
            </span>

            <span className="sidebar-enquiry-label">
              Explore our work
            </span>
          </Link>

          <div className="sidebar-copyright">
            © MGP INVESTMENTS
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;

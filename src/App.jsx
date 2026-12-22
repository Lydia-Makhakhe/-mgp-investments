
import { useState, useLayoutEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Hero from './components/home/Hero';
import WhatWeDo from './components/home/WhatWeDo';
import OurJourney from './components/home/OurJourney';
import WhyChooseMGP from './components/home/WhyChooseMGP';

import About from './components/home/About';
import Projects from './components/home/Projects';
import LegalPages from './pages/LegalPages';
import Contact from './pages/Contact';


/* =========================================
   PAGE COMPONENTS
========================================= */

function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <OurJourney />
      <WhyChooseMGP />
    </>
  );
}


/* =========================================
   SCROLL MANAGEMENT
========================================= */

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    // Navigate to a specific section when a hash exists.
    if (hash) {
      const sectionId = decodeURIComponent(hash.slice(1));
      const destination = document.getElementById(sectionId);

      if (destination) {
        destination.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });

        return;
      }
    }

    // Otherwise, start at the top of the page.
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });

  }, [pathname, hash, key]);

  return null;
}


/* =========================================
   APPLICATION LAYOUT
========================================= */

function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed((previous) => !previous);
  };

  return (
    <div className="app-shell">

      {/* SCROLL MANAGEMENT */}

      <ScrollManager />


      {/* =====================================
          SIDEBAR NAVIGATION
      ===================================== */}

      <Navbar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
      />


      {/* =====================================
          MAIN WEBSITE CONTENT
      ===================================== */}

      <div
        className={`app-main ${
          sidebarCollapsed ? 'is-collapsed' : ''
        }`}
      >

        {/* PAGE ROUTES */}

        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/projects"
            element={<Projects />}
          />

          {/* FALLBACK ROUTE */}

          <Route
            path="*"
            element={<HomePage />}
          />

          <Route path="/privacy" element={<LegalPages />} />
          <Route path="/terms" element={<LegalPages />} />

          <Route path="/contact" element={<Contact />} />
        </Routes>


        {/* =====================================
            GLOBAL FOOTER
        ===================================== */}

        <Footer />

      </div>

    </div>
  );
}


/* =========================================
   MAIN APP
========================================= */

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;

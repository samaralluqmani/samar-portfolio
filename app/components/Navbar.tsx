"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Certificates", href: "#certificates", id: "certificates" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <header className="site-navbar">
      <nav className="navbar-container">
        {/* Logo */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={closeMenu}
        >
          <span className="navbar-logo">SA</span>

          <span className="navbar-name">
            Samar Alluqmani
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              className={`nav-link ${
                activeSection === link.id
                  ? "nav-link-active"
                  : ""
              }`}
              href={link.href}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="navbar-actions">
          <a
            href="/Samar_Alluqmani_CV.pdf"
            download
            className="download-button navbar-cv"
          >
            Download CV ↓
          </a>

          <button
            type="button"
            className={`menu-button ${
              menuOpen ? "menu-open" : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu ${
            menuOpen ? "mobile-menu-open" : ""
          }`}
        >
          <div className="mobile-menu-inner">
            <div className="mobile-nav-links">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className={
                    activeSection === link.id
                      ? "mobile-nav-active"
                      : ""
                  }
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {link.name}

                  <span className="mobile-nav-arrow">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <a
              href="/Samar_Alluqmani_CV.pdf"
              download
              className="mobile-cv-button"
              onClick={closeMenu}
            >
              Download CV
              <span>↓</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
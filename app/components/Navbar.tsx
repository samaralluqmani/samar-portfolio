"use client";

import { useEffect, useRef, useState } from "react";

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

  const menuButton = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 1051px)");
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", handleResize);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", handleResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-navbar">
      <nav className="navbar-container" aria-label="Main navigation">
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
              aria-current={activeSection === link.id ? "location" : undefined}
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
            ref={menuButton}
            type="button"
            className={`menu-button ${
              menuOpen ? "menu-open" : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-navigation"
          inert={!menuOpen}
          className={`mobile-menu ${
            menuOpen ? "mobile-menu-open" : ""
          }`}
        >
          <div className="mobile-menu-inner">
            <div className="mobile-nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    closeMenu();
                    const section = document.getElementById(link.id);
                    if (section) {
                      section.setAttribute("tabindex", "-1");
                      section.focus({ preventScroll: true });
                    }
                  }}
                  aria-current={activeSection === link.id ? "location" : undefined}
                  className={
                    activeSection === link.id
                      ? "mobile-nav-active"
                      : ""
                  }
                >
                  {link.name}

                  <span className="mobile-nav-arrow" aria-hidden="true">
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

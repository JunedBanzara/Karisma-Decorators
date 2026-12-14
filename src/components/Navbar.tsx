import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 64);

      const sections = NAV_ITEMS.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { href: item.href, top: rect.top, bottom: rect.bottom };
      }).filter(Boolean) as { href: string; top: number; bottom: number }[];

      const current = sections.find((s) => s.top <= 160 && s.bottom > 160);
      if (current) {
        setActiveHref(current.href);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label="Karisma Decorators Home"
        >
          <span className="navbar__wordmark">KARISMA DECORATORS</span>
          <span className="navbar__since">EST. 1990</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`navbar__link ${
                    activeHref === item.href ? 'navbar__link--active' : ''
                  }`}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="navbar__cta"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            DISCUSS YOUR PROJECT
          </a>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__drawer">
          <ul className="navbar__drawer-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="navbar__drawer-link"
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn btn--primary-light navbar__drawer-cta"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            DISCUSS YOUR PROJECT
          </a>
        </div>
      )}
    </header>
  );
};

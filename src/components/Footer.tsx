import React from 'react';
import { CONTACT_PLACEHOLDERS, NAV_ITEMS, SERVICES } from '../data/siteContent';
import './Footer.css';

export const Footer: React.FC = () => {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__closing">
          <span className="eyebrow eyebrow--light">KARISMA DECORATORS</span>
          <p className="heading-serif footer__closing-statement">
            TRANSFORMING SPACES. CREATING LASTING IMPRESSIONS.
          </p>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__wordmark">KARISMA DECORATORS</div>
            <div className="footer__registered">REGISTERED SINCE 1990</div>
            <p className="footer__intro">
              An established interior execution firm specialising in transforming
              empty structures into beautifully finished residential and
              commercial spaces.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Navigation</h3>
            <ul className="footer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Services</h3>
            <ul className="footer__links">
              {SERVICES.map((service) => (
                <li key={service.number}>
                  <a
                    href="#services"
                    onClick={(e) => handleSmoothScroll(e, '#services')}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Contact &amp; Socials</h3>
            <ul className="footer__contact-list">
              <li>{CONTACT_PLACEHOLDERS.phoneLabel}</li>
              <li>{CONTACT_PLACEHOLDERS.emailLabel}</li>
              <li>{CONTACT_PLACEHOLDERS.addressLabel}</li>
            </ul>
            <div className="footer__socials">
              {CONTACT_PLACEHOLDERS.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => e.preventDefault()}
                  title={`${social.label} placeholder`}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} Karisma Decorators. All rights reserved.
          </p>
          <p className="footer__tagline">
            FROM STRUCTURE TO SIGNATURE.
          </p>
        </div>
      </div>
    </footer>
  );
};

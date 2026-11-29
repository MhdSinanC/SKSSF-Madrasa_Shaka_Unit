import React from 'react'
import SKSSFLogo from './SKSSFLogo'
import SKSSFFlag from './SKSSFFlag'
import './Footer.css'

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      {/* Flag stripe top */}
      <div className="footer__flag-stripe">
        <div className="footer__stripe footer__stripe--green"></div>
        <div className="footer__stripe footer__stripe--white"></div>
        <div className="footer__stripe footer__stripe--blue"></div>
      </div>

      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <div className="footer__brand-row">
              <SKSSFLogo size={48} />
              <div>
                <h3 className="footer__title"><span className="skssf-wordmark">SKSSF</span> Madrasa</h3>
                <p className="footer__unit">Shaka Unit</p>
              </div>
            </div>
            <p className="footer__description">
              Dedicated to nurturing Islamic knowledge and building a stronger
              community through education, service, and brotherhood.
            </p>
            <div className="footer__flag-display">
              <SKSSFFlag width={140} height="auto" />
            </div>
          </div>

          <div className="footer__links-section">
            <h4 className="footer__links-title">Quick Links</h4>
            <ul className="footer__links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#members">Our Team</a></li>
              <li><a href="#venues">Venues</a></li>
              <li><a href="#activities">Activities</a></li>
            </ul>
          </div>

          <div className="footer__links-section">
            <h4 className="footer__links-title">Programs</h4>
            <ul className="footer__links">
              <li><a href="#activities">Quran Studies</a></li>
              <li><a href="#activities">Youth Camp</a></li>
              <li><a href="#activities">Seminars</a></li>
              <li><a href="#activities">Charity</a></li>
              <li><a href="#activities">Sports Fest</a></li>
            </ul>
          </div>

          <div className="footer__links-section">
            <h4 className="footer__links-title">Contact</h4>
            <ul className="footer__links footer__links--contact">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Shaka, Kerala, India
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                info@skssf-shaka.org
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                +91 XXXXX XXXXX
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} <span className="skssf-wordmark">SKSSF</span> Madrasa Shaka Unit. All rights reserved.
          </p>
          <p className="footer__tagline" lang="ml">
            <span className="tagline-word--blue">വിജ്ഞാനം,</span>{' '}
            <span className="tagline-word--white">വിനയം,</span>{' '}
            <span className="tagline-word--green">സേവനം</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

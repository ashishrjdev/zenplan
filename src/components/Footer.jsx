import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer({ variant = 'auth' }) {
  if (variant === 'landing') {
    return (
      <footer className="footer footer-landing">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-column">
              <div className="footer-brand">
                <div className="logo-icon-wrapper">
                  <span className="material-symbols-outlined">spa</span>
                </div>
                <h3 className="footer-brand-text">ZenPlan</h3>
              </div>
              <p className="footer-description">
                The daily planner designed to quiet the noise. Reclaim your focus with an interface that feels like a deep breath.
              </p>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Company</h4>
              <nav className="footer-links">
                <a href="#about">About Us</a>
                <a href="#careers">Careers</a>
                <a href="#blog">Blog</a>
              </nav>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Product</h4>
              <nav className="footer-links">
                <a href="#manifesto">Manifesto</a>
                <a href="#release-notes">Release Notes</a>
                <a href="#desktop-app">Desktop App</a>
              </nav>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Legal</h4>
              <nav className="footer-links">
                <a href="#privacy">Privacy First</a>
                <a href="#terms">Terms</a>
                <a href="#open-source">Open Source</a>
              </nav>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">© 2024 ZenPlan. Designed for focus.</p>
            <div className="footer-social">
              <a href="#"><span className="material-symbols-outlined">alternate_email</span></a>
              <a href="#"><span className="material-symbols-outlined">public</span></a>
              <a href="#"><span className="material-symbols-outlined">groups</span></a>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  if (variant === 'dashboard') {
    return (
      <footer className="footer footer-dashboard">
        <p className="footer-text">Focus mode active • ZenPlan 2023</p>
      </footer>
    )
  }

  // Default: auth variant (for login, signup, etc.)
  return (
    <footer className="footer footer-auth">
      <p className="footer-links-row">
        <Link to="/privacy" className="footer-link">Privacy Policy</Link>
        <span className="footer-separator">•</span>
        <Link to="/terms" className="footer-link">Terms of Service</Link>
      </p>
      <p className="footer-text">
        © 2024 ZenPlan Inc. All rights reserved.
      </p>
    </footer>
  )
}

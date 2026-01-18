import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './LandingPage.css'

export default function LandingPage() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <div className="landing-page">
      <Navbar showNavLinks={true} currentPage="home" />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="tag-pulse">
                <span className="pulse-circle"></span>
                <span className="pulse-dot"></span>
              </span>
              Mindful Productivity
            </div>
            <h1 className="hero-headline">
              Simplify your day, find your <span className="text-primary italic">zen.</span>
            </h1>
            <p className="hero-description">
              The daily planner designed to quiet the noise. Reclaim your focus with an interface that feels like a deep breath.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary btn-hero-primary">Start Planning Now</button>
              <button className="btn-secondary btn-hero-secondary">The Philosophy</button>
            </div>
            <div className="hero-stats">
              <div className="user-avatars">
                <div className="avatar" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCK_9hBYL4DAql1UrE6ZWszxIq-0MXtzJuWo4XsaT6eBwsLC9Ob8CIA8L7YJ6BNP2NVGYzXQ2XrrmBmSSE96ErlrOl-dZjyu_IvxcrmASzH75Ab-NpmJHNspsDhHSu3TRzrQQO6ZutjFOO7VKd4mW7deOj2FPsjx-Ss9ZTrVUZn4CHjOHSh9hwRRvQddxHId-oeZdnEVxBf_Zq4V66BUJ_0Gn7YepXmmscLAB2Z3cJKW9SqpuDVNQhk2rgoQHSsYfX1V6q9eSKaGW0')"}}></div>
                <div className="avatar" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDx_DErNxnH56TKxaZvANgcWH8VW6I8vbZrsk3W-_9RtP3Cc-ea_WJAvaNA36ENRTij8AbeUSRvU0UDPmHOxtpbk9tySQp0K7k4YCgdWzMQV5IfRp04NKXVFJeHrxReFmx694kQKSPnckbyE1cGtylXVZMLG-KNGeMgDZecTKwCSKtdqgChJUfyM-TT80fE1xw3QjJJ1WKG7CYjRaUbYAOduK1ls9Cre4AqLHC_3T9l6RLKdlAOFJR_5GmRFAjlHKhdx2b0F39ABGY')"}}></div>
                <div className="avatar" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8O2HLWAdeMAWKtFtsKuuPubJjJ_605wFO-GnjwAOVXtm0nIVfdO1CzvU0dwSpMSXvOt5HjoeMhBNjlaMLm90yS3_v-vke9jR_JrFFOjocCxt7N7hGvB-B76qxD08VKghNrzjy9cMw6uZnHRJTTS1NFa6pUH8AE_w2msqqrwL694E8HSOtRMO-yc-sfaMoSC7Wyl0HI5csKFGZs31mLgB8wbjN70mEOOTJ6ToA1uwkjkuSahHB6ljz55Arh2KqwYhvXY6iz7VNk9o')"}}></div>
              </div>
              <p className="stats-text">
                Trusted by <span className="stats-number">8,000+</span> daily users
              </p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-background">
              <div className="bg-blur-1"></div>
              <div className="bg-blur-2"></div>
            </div>
            <div className="abstract-shape">
              <div className="shape-header">
                <div className="shape-bar"></div>
                <div className="shape-bar small"></div>
              </div>
              <div className="shape-items">
                <div className="shape-item"></div>
                <div className="shape-item"></div>
                <div className="shape-item short"></div>
              </div>
              <div className="shape-checkmark">
                <div className="checkmark-circle">
                  <span className="material-symbols-outlined">check</span>
                </div>
              </div>
            </div>
            <div className="floating-card card-1">
              <div className="card-header">
                <span className="material-symbols-outlined icon-schedule">schedule</span>
                <div className="card-bar"></div>
              </div>
              <div className="card-bar full"></div>
              <div className="card-bar short"></div>
            </div>
            <div className="floating-card card-2">
              <div className="card-header">
                <div className="icon-done">
                  <span className="material-symbols-outlined">done_all</span>
                </div>
                <div className="card-bar"></div>
              </div>
              <div className="card-bar full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Experience Section */}
      <section className="core-experience" id="features">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-tag">Core Experience</h2>
            <h3 className="section-headline">Designed for clarity</h3>
            <p className="section-description">
              We've eliminated the friction of traditional task managers. ZenPlan prioritizes your cognitive load over feature bloat.
            </p>
          </div>
          <div className="feature-cards">
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">flare</span>
              </div>
              <div className="feature-content">
                <h4 className="feature-title">Calm Focus</h4>
                <p className="feature-description">
                  A minimalist environment that filters out digital noise, helping you enter deep work states faster and stay there longer.
                </p>
                <ul className="feature-list">
                  <li>
                    <span className="material-symbols-outlined">check_circle</span>
                    Zero distraction mode
                  </li>
                  <li>
                    <span className="material-symbols-outlined">check_circle</span>
                    Gentle notifications
                  </li>
                </ul>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">ink_pen</span>
              </div>
              <div className="feature-content">
                <h4 className="feature-title">Fluid Canvas</h4>
                <p className="feature-description">
                  Capture ideas as they come. Our rich editor blends tasks, notes, and goals into a single, cohesive planning stream.
                </p>
                <ul className="feature-list">
                  <li>
                    <span className="material-symbols-outlined">check_circle</span>
                    Slash commands support
                  </li>
                  <li>
                    <span className="material-symbols-outlined">check_circle</span>
                    Drag-and-drop hierarchy
                  </li>
                </ul>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">waves</span>
              </div>
              <div className="feature-content">
                <h4 className="feature-title">Daily Flow</h4>
                <p className="feature-description">
                  Stop chasing deadlines. Visualize your day through a time-blocking lens that respects your natural energy levels.
                </p>
                <ul className="feature-list">
                  <li>
                    <span className="material-symbols-outlined">check_circle</span>
                    Energy-based scheduling
                  </li>
                  <li>
                    <span className="material-symbols-outlined">check_circle</span>
                    Smart wrap-up reviews
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section className="promise" id="pricing">
        <div className="promise-container">
          <div className="promise-header">
            <h2 className="section-tag">Our Promise</h2>
            <h3 className="section-headline">Clarity should be accessible</h3>
          </div>
          <div className="access-card-wrapper">
            <div className="access-card">
              <div className="forever-badge">FOREVER</div>
              <div className="access-header">
                <h4 className="access-title">Full Access</h4>
                <div className="access-price">Absolutely Free</div>
              </div>
              <p className="access-subtitle">No hidden costs. No credit card. No "Pro" tiers.</p>
              <div className="access-features">
                <div className="access-feature">
                  <span className="material-symbols-outlined">check</span>
                  <span>Unlimited Tasks</span>
                </div>
                <div className="access-feature">
                  <span className="material-symbols-outlined">check</span>
                  <span>Multi-device Sync</span>
                </div>
                <div className="access-feature">
                  <span className="material-symbols-outlined">check</span>
                  <span>Daily Reviews</span>
                </div>
                <div className="access-feature">
                  <span className="material-symbols-outlined">check</span>
                  <span>Dark Mode included</span>
                </div>
              </div>
              <button className="btn-primary btn-access">Start Planning Now</button>
              <p className="access-footer">Join 8,000+ others finding their zen today.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-header">
                <h2 className="contact-tag">GET IN TOUCH</h2>
                <h3 className="contact-headline">Reach out to us</h3>
                <p className="contact-description">
                  Have questions or ideas? We're here to help you find your productivity zen. Our team typically responds within 24 hours.
                </p>
              </div>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-icon-circle">
                    <span className="material-symbols-outlined">alternate_email</span>
                  </div>
                  <div className="contact-detail-content">
                    <h4 className="contact-detail-label">EMAIL</h4>
                    <p className="contact-detail-value">hello@zenplan.app</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <div className="contact-icon-circle">
                    <span className="material-symbols-outlined">public</span>
                  </div>
                  <div className="contact-detail-content">
                    <h4 className="contact-detail-label">COMMUNITY</h4>
                    <p className="contact-detail-value">
                      <a href="#" className="community-link">Twitter</a>{' '}
                      <a href="#" className="community-link">Discord</a>{' '}
                      <a href="#" className="community-link">GitHub</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-form-wrapper">
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" id="name" name="name" className="form-input" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" id="email" name="email" className="form-input" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea id="message" name="message" className="form-textarea" rows="6" placeholder="How can we help you?" required></textarea>
                </div>
                <button type="submit" className="btn-primary btn-form">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-pattern"></div>
          <div className="cta-content">
            <h2 className="cta-headline">Ready to embrace the calm?</h2>
            <p className="cta-description">
              Reclaim your time and energy. ZenPlan is where your productivity finally meets peace of mind.
            </p>
            <div className="cta-actions">
              <button className="btn-white">Get Started for Free</button>
              <p className="cta-footer">
                <span className="material-symbols-outlined">verified</span>
                Free forever, for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer variant="landing" />
    </div>
  )
}

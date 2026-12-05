
import './App.css'
import Signup from './pages/auth/Signup'

function App() {
  // Open the Sign Up page when the URL is /signup
  if (window.location.pathname === '/signup') {
    return <Signup />
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">R</span>
          RoomRevive
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a href="/login" className="login-btn">Log in</a>
          <a href="/signup" className="nav-cta">Get started</a>
        </div>
      </nav>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">✦ YOUR SPACE, REIMAGINED</span>

            <h1>
              Your dream room,
              <span> within your budget.</span>
            </h1>

            <p>
              Transform your existing room into a space you love.
              Get AI-powered makeover ideas, smart shopping suggestions
              and budget-friendly inspiration.
            </p>

            <div className="hero-buttons">
              <a href="/signup" className="primary-btn">
                ✨ Explore AI Makeover
              </a>
              <a href="#how-it-works" className="secondary-btn">
                Discover how it works →
              </a>
            </div>

            <div className="hero-note">
              <span>✓</span> Affordable ideas
              <span>✓</span> Smart recommendations
              <span>✓</span> AI-powered designs
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000"
              alt="Beautiful modern living room makeover"
            />
            <div className="image-label">
              <span>✦</span>
              <div>
                <strong>A space you'll love</strong>
                <small>Designed around your budget</small>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHAT ROOMREVIVE OFFERS</span>
            <h2>Everything your room needs</h2>
            <p>One place to plan, redesign and improve your space.</p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">📸</div>
              <h3>Room Analysis</h3>
              <p>Upload a room photo and explore its makeover possibilities.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>AI Makeover</h3>
              <p>Discover new design ideas inspired by your room and style.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Budget Planner</h3>
              <p>Plan your room transformation according to your budget.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🛍️</div>
              <h3>Smart Shopping</h3>
              <p>Explore useful products and affordable shopping ideas.</p>
            </article>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">A SIMPLE PROCESS</span>
            <h2>Your makeover in three steps</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span>01</span>
              <h3>Upload your room</h3>
              <p>Start with a photo of the space you want to transform.</p>
            </div>

            <div className="step-card">
              <span>02</span>
              <h3>Choose your style</h3>
              <p>Tell us your preferences and your available budget.</p>
            </div>

            <div className="step-card">
              <span>03</span>
              <h3>Explore your design</h3>
              <p>Discover makeover ideas and products for your space.</p>
            </div>
          </div>
        </section>

        <section className="bottom-cta" id="about">
          <span className="eyebrow">A FRESH START FOR YOUR SPACE</span>
          <h2>Ready to revive your room?</h2>
          <p>Great design doesn't have to come with a big price tag.</p>
          <a href="/signup" className="primary-btn">Start your journey →</a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <span className="brand-icon">R</span>
          RoomRevive
        </a>
        <p>Reimagine your space. Rethink your budget.</p>
        <small>© 2026 RoomRevive. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App

import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Science, Technology <br/>& Society
        </h1>
        <p className="hero-subtitle">
          Contemporary Issues in Science and Technology
        </p>
        <p className="hero-description">
          Exploring the profound impact of artificial intelligence and automation 
          on modern society, examining historical context, cultural implications, 
          and proposing solutions for a sustainable future.
        </p>
        <div className="hero-cta">
          <Link to="/history" className="btn-primary">
            Explore the Issue
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-card">
          <div className="visual-icon">🤖</div>
          <h3>AI & Automation</h3>
          <p>Transforming Industries</p>
        </div>
        <div className="visual-card">
          <div className="visual-icon">🌐</div>
          <h3>Global Impact</h3>
          <p>Reshaping Society</p>
        </div>
        <div className="visual-card">
          <div className="visual-icon">💡</div>
          <h3>Innovation</h3>
          <p>Future Solutions</p>
        </div>
      </div>
    </section>
  )
}

export default Hero

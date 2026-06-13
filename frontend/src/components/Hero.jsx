import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import CountUp from './CountUp';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <div className="hero-grid"></div>
        <div className="hero-sheen"></div>
      </div>

      <Container className="hero-container">
        <Row className="align-items-center min-vh-100">
          <Col lg={7} className="hero-content">
            <span className="hero-badge hero-animate hero-animate-1">
              <i className="bi bi-stars"></i>
              Websites, software, and cloud solutions
            </span>
            <h1 className="hero-title hero-animate hero-animate-2">
              Professional websites and software for growing companies
            </h1>
            <p className="hero-description hero-animate hero-animate-3">
              Afghan Tech Solutions helps businesses build a stronger online
              presence with clean design, reliable development, and practical
              digital systems.
            </p>
            <div className="hero-actions hero-animate hero-animate-4">
              <Link to="/contact" className="btn btn-primary-custom btn-lg btn-glow">
                Start Your Project
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
              <Link to="/services" className="btn btn-outline-custom btn-lg">
                Explore Services
              </Link>
            </div>
            <div className="hero-stats hero-animate hero-animate-5">
              <div className="stat-item">
                <CountUp end={30} suffix="+" />
                <span>Projects Planned</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <CountUp end={6} suffix="" />
                <span>Core Services</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <CountUp end={100} suffix="%" />
                <span>Focused Delivery</span>
              </div>
            </div>
          </Col>
          <Col lg={5} className="d-none d-lg-block">
            <div className="hero-visual hero-animate hero-animate-3">
              <div className="hero-dashboard">
                <div className="dashboard-topbar">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="dashboard-header">
                  <div>
                    <small>Company Website</small>
                    <strong>Business Dashboard</strong>
                  </div>
                  <i className="bi bi-check2-circle"></i>
                </div>
                <div className="dashboard-metrics">
                  <div><strong>92%</strong><span>Ready to launch</span></div>
                  <div><strong>14</strong><span>Completed tasks</span></div>
                </div>
                <div className="dashboard-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="hero-card hero-card-1">
                <div className="hero-card-icon"><i className="bi bi-code-slash"></i></div>
                <div>
                  <span className="hero-card-label">Websites</span>
                  <small>Clean and responsive</small>
                </div>
              </div>
              <div className="hero-card hero-card-2">
                <div className="hero-card-icon"><i className="bi bi-diagram-3"></i></div>
                <div>
                  <span className="hero-card-label">Software</span>
                  <small>Built for daily work</small>
                </div>
              </div>
              <div className="hero-card hero-card-3">
                <div className="hero-card-icon"><i className="bi bi-shield-check"></i></div>
                <div>
                  <span className="hero-card-label">Cloud</span>
                  <small>Secure deployment</small>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;

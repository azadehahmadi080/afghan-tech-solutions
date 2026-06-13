import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <Row className="gy-4">
          <Col lg={4} md={6}>
            <div className="footer-brand">
              <i className="bi bi-cpu-fill"></i>
              Afghan Tech Solutions
            </div>
            <p className="footer-description">
              Modern websites, custom software, and cloud solutions for businesses
              that want a stronger digital presence.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
              <a href="#" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
              <a href="#" aria-label="GitHub"><i className="bi bi-github"></i></a>
            </div>
          </Col>
          <Col lg={2} md={6}>
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
            </ul>
          </Col>
          <Col lg={2} md={6}>
            <h5 className="footer-heading">Services</h5>
            <ul className="footer-links">
              <li><Link to="/services">Website Design</Link></li>
              <li><Link to="/services">Custom Software</Link></li>
              <li><Link to="/services">Cloud Solutions</Link></li>
              <li><Link to="/services">Security</Link></li>
            </ul>
          </Col>
          <Col lg={4} md={6}>
            <h5 className="footer-heading">Contact Us</h5>
            <ul className="footer-contact">
              <li>
                <i className="bi bi-geo-alt"></i>
                Kabul, Afghanistan
              </li>
              <li>
                <i className="bi bi-envelope"></i>
                hello@afghantechsolutions.com
              </li>
              <li>
                <i className="bi bi-telephone"></i>
                +93 70 123 4567
              </li>
            </ul>
          </Col>
        </Row>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Afghan Tech Solutions. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;

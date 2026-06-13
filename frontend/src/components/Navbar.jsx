import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <BSNavbar
      expand="lg"
      fixed="top"
      className={`custom-navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      expanded={expanded}
    >
      <Container>
        <BSNavbar.Brand as={Link} to="/" className="brand-text" onClick={() => setExpanded(false)}>
          <span className="brand-logo">
            ATS
          </span>
          <span className="brand-wordmark">
            <span>Afghan Tech</span>
            <small>Solutions</small>
          </span>
        </BSNavbar.Brand>
        <BSNavbar.Toggle
          aria-controls="main-navbar"
          onClick={() => setExpanded(!expanded)}
        />
        <BSNavbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center">
            {navLinks.map(({ to, label }) => (
              <Nav.Link
                key={to}
                as={NavLink}
                to={to}
                end={to === '/'}
                className="nav-link-custom"
                onClick={() => setExpanded(false)}
              >
                {label}
              </Nav.Link>
            ))}
            <Nav.Link
              as={Link}
              to="/contact"
              className="btn btn-primary-custom nav-cta ms-lg-3 mt-3 mt-lg-0"
              onClick={() => setExpanded(false)}
            >
              Let&apos;s Talk
            </Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import AnimateOnScroll from '../components/AnimateOnScroll';
import TechMarquee from '../components/TechMarquee';
import { getServices, getProjects } from '../api/api';
import './Home.css';

function Home() {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getServices(), getProjects()])
      .then(([servicesData, projectsData]) => {
        setServices(servicesData.slice(0, 3));
        setProjects(projectsData.slice(0, 3));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Hero />
      <TechMarquee />

      <section className="section-padding intro-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <AnimateOnScroll animation="fade-right">
                <span className="section-label">Who We Are</span>
                <h2 className="section-title">A modern technology partner for your next step</h2>
                <p className="intro-text">
                  We help businesses replace confusing digital experiences with
                  clear, reliable products. Every project starts with your goal,
                  then moves through design, development, testing, and launch with
                  a simple process.
                </p>
                <p className="intro-text">
                  The result is a website, app, or system that looks professional,
                  loads quickly, works on every device, and is easy for your team
                  to manage.
                </p>
                <Link to="/about" className="btn btn-outline-custom mt-2">
                  Learn More About Us
                </Link>
              </AnimateOnScroll>
            </Col>
            <Col lg={6}>
              <AnimateOnScroll animation="fade-left" delay={150}>
                <div className="intro-visual">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                    alt="Team collaboration"
                    className="intro-image"
                  />
                  <div className="intro-accent"></div>
                  <div className="intro-floating-card">
                    <i className="bi bi-lightning-charge-fill"></i>
                    <span>Plan. Design. Build. Launch.</span>
                  </div>
                </div>
              </AnimateOnScroll>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section-padding services-preview bg-light">
        <Container>
          <AnimateOnScroll animation="fade-up" className="text-center">
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Everything you need to launch, improve, or modernize your digital presence
            </p>
          </AnimateOnScroll>
          {loading ? (
            <div className="loading-spinner">
              <Spinner animation="border" variant="primary" />
            </div>
          ) : (
            <Row className="g-4">
              {services.map((service, index) => (
                <Col key={service.id} md={6} lg={4}>
                  <AnimateOnScroll animation="fade-up" delay={index * 120}>
                    <ServiceCard {...service} />
                  </AnimateOnScroll>
                </Col>
              ))}
            </Row>
          )}
          <AnimateOnScroll animation="fade-up" delay={200} className="text-center mt-5">
            <Link to="/services" className="btn btn-primary-custom">
              View All Services
            </Link>
          </AnimateOnScroll>
        </Container>
      </section>

      <section className="section-padding projects-preview">
        <Container>
          <AnimateOnScroll animation="fade-up" className="text-center">
            <span className="section-label">Our Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Practical examples of websites, systems, and platforms we can build
            </p>
          </AnimateOnScroll>
          {loading ? (
            <div className="loading-spinner">
              <Spinner animation="border" variant="primary" />
            </div>
          ) : (
            <Row className="g-4">
              {projects.map((project, index) => (
                <Col key={project.id} md={6} lg={4}>
                  <AnimateOnScroll animation="zoom-in" delay={index * 120}>
                    <ProjectCard {...project} />
                  </AnimateOnScroll>
                </Col>
              ))}
            </Row>
          )}
          <AnimateOnScroll animation="fade-up" delay={200} className="text-center mt-5">
            <Link to="/projects" className="btn btn-outline-custom">
              View All Projects
            </Link>
          </AnimateOnScroll>
        </Container>
      </section>

      <section className="cta-section">
        <div className="cta-bg-orbs">
          <div className="cta-orb cta-orb-1"></div>
          <div className="cta-orb cta-orb-2"></div>
        </div>
        <Container>
          <AnimateOnScroll animation="zoom-in" className="cta-content text-center">
            <h2>Ready for a cleaner, stronger digital presence?</h2>
            <p>
              Tell us what you want to improve. We will help you shape the idea,
              choose the right technology, and build it with care.
            </p>
            <Link to="/contact" className="btn btn-light btn-lg cta-btn">
              Get in Touch
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}

export default Home;

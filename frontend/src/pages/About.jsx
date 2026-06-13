import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import TeamCard from '../components/TeamCard';
import PageHeader from '../components/PageHeader';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { getTeam } from '../api/api';
import './About.css';

function About() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTeam()
      .then(setTeam)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="A focused technology team building clear, reliable digital products"
      />

      <section className="section-padding">
        <Container>
          <Row className="align-items-center mb-5">
            <Col lg={6} className="mb-4 mb-lg-0">
              <AnimateOnScroll animation="fade-right">
                <span className="section-label">Our Story</span>
                <h2 className="section-title">We build technology that feels simple to use</h2>
                <p className="about-text">
                  Afghan Tech Solutions helps businesses turn ideas into polished
                  digital products. We focus on clear planning, modern design, and
                  dependable engineering so the final product supports real work.
                </p>
                <p className="about-text">
                  We keep communication practical and honest. You always know what
                  we are building, why it matters, and how it will help your
                  customers or team.
                </p>
              </AnimateOnScroll>
            </Col>
            <Col lg={6}>
              <AnimateOnScroll animation="fade-left" delay={150}>
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop"
                  alt="Office workspace"
                  className="about-image"
                />
              </AnimateOnScroll>
            </Col>
          </Row>

          <Row className="g-4 mb-5">
            {[
              { icon: 'bullseye', title: 'Our Mission', text: 'To help businesses launch better websites, smarter systems, and secure digital tools.' },
              { icon: 'eye', title: 'Our Vision', text: 'To be a trusted Afghan technology company known for quality, clarity, and dependable delivery.' },
              { icon: 'heart', title: 'Our Values', text: 'Simple communication, thoughtful design, strong engineering, and long-term support.' },
            ].map((item, index) => (
              <Col md={4} key={item.title}>
                <AnimateOnScroll animation="fade-up" delay={index * 120}>
                  <div className="value-card">
                    <div className="value-icon"><i className={`bi bi-${item.icon}`}></i></div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </AnimateOnScroll>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="section-padding bg-light">
        <Container>
          <AnimateOnScroll animation="fade-up" className="text-center">
            <span className="section-label">The People</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              Strategy, design, development, and support in one focused team
            </p>
          </AnimateOnScroll>
          {loading && (
            <div className="loading-spinner">
              <Spinner animation="border" variant="primary" />
            </div>
          )}
          {error && <p className="error-message">{error}</p>}
          {!loading && !error && (
            <Row className="g-4">
              {team.map((member, index) => (
                <Col key={member.id} sm={6} lg={3}>
                  <AnimateOnScroll animation="zoom-in" delay={index * 100}>
                    <TeamCard {...member} />
                  </AnimateOnScroll>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </>
  );
}

export default About;

import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import ServiceCard from '../components/ServiceCard';
import PageHeader from '../components/PageHeader';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { getServices } from '../api/api';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getServices()
      .then(setServices)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Professional digital services built for performance, security, and long-term business value"
      />

      <section className="section-padding">
        <Container>
          {loading && (
            <div className="loading-spinner">
              <Spinner animation="border" variant="primary" />
            </div>
          )}
          {error && <p className="error-message">{error}</p>}
          {!loading && !error && (
            <Row className="g-4">
              {services.map((service, index) => (
                <Col key={service.id} md={6} lg={4}>
                  <AnimateOnScroll animation="fade-up" delay={(index % 3) * 100}>
                    <ServiceCard {...service} />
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

export default Services;

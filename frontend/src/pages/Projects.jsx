import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import ProjectCard from '../components/ProjectCard';
import PageHeader from '../components/PageHeader';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { getProjects } from '../api/api';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        title="Our Projects"
        subtitle="A focused showcase of digital platforms, systems, and cloud solutions built for real business needs"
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
              {projects.map((project, index) => (
                <Col key={project.id} md={6} lg={4}>
                  <AnimateOnScroll animation="zoom-in" delay={(index % 3) * 100}>
                    <ProjectCard {...project} />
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

export default Projects;

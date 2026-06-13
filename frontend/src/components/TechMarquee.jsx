import './TechMarquee.css';

const technologies = [
  'React', 'Node.js', 'AWS', 'TypeScript', 'Docker', 'Kubernetes',
  'GraphQL', 'PostgreSQL', 'Python', 'Next.js', 'Azure', 'Figma',
];

function TechMarquee() {
  const items = [...technologies, ...technologies];

  return (
    <section className="tech-marquee-section">
      <div className="tech-marquee-label">Technologies we work with</div>
      <div className="tech-marquee-track">
        <div className="tech-marquee-content">
          {items.map((tech, index) => (
            <span key={`${tech}-${index}`} className="tech-marquee-item">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechMarquee;

import { Container } from 'react-bootstrap';
import './PageHeader.css';

function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="page-header-bg">
        <div className="page-header-orb page-header-orb-1"></div>
        <div className="page-header-orb page-header-orb-2"></div>
        <div className="page-header-grid"></div>
      </div>
      <Container className="page-header-content">
        <h1 className="page-header-title">{title}</h1>
        <p className="page-header-subtitle">{subtitle}</p>
      </Container>
    </section>
  );
}

export default PageHeader;

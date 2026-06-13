import { Card } from 'react-bootstrap';
import './ServiceCard.css';

function ServiceCard({ title, description, icon }) {
  return (
    <Card className="service-card h-100">
      <Card.Body>
        <div className="service-icon">
          <i className={`bi bi-${icon}`}></i>
        </div>
        <Card.Title className="service-title">{title}</Card.Title>
        <Card.Text className="service-description">{description}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ServiceCard;

import { Card, Badge } from 'react-bootstrap';
import './ProjectCard.css';

function ProjectCard({ title, description, category, image }) {
  return (
    <Card className="project-card h-100">
      <div className="project-image-wrapper">
        <Card.Img variant="top" src={image} alt={title} className="project-image" />
        <Badge className="project-badge">{category}</Badge>
      </div>
      <Card.Body>
        <Card.Title className="project-title">{title}</Card.Title>
        <Card.Text className="project-description">{description}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;

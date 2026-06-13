import { Card } from 'react-bootstrap';
import './TeamCard.css';

function TeamCard({ name, role, bio, image }) {
  return (
    <Card className="team-card h-100 text-center">
      <Card.Body>
        <div className="team-avatar-wrapper">
          <img src={image} alt={name} className="team-avatar" />
        </div>
        <Card.Title className="team-name">{name}</Card.Title>
        <p className="team-role">{role}</p>
        <Card.Text className="team-bio">{bio}</Card.Text>
        <div className="team-social">
          <a href="#" aria-label={`${name} LinkedIn`}><i className="bi bi-linkedin"></i></a>
          <a href="#" aria-label={`${name} Twitter`}><i className="bi bi-twitter-x"></i></a>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TeamCard;

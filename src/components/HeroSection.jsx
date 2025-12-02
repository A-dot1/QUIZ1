import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import hero from '../data/Hero';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section">
      <Container fluid className="h-100 p-0 m-0">
        <Row className="h-100 g-0">
          <Col md={6} className="hero-content">
            <div>
              <h1 className="display-3 fw-bold mb-3">
                {hero.title}
              </h1>
              <p className="lead mb-3">
                {hero.subtitle}
              </p>
              <Button
                as={Link}
                to={hero.ctaLink}
                variant="primary"
                size="lg"
                className="px-4 py-2 mt-2"
              >
                {hero.ctaText}
              </Button>
            </div>
          </Col>
          <Col md={6} className="hero-image">
            <div
              className="h-100"
              style={{
                backgroundImage: `url(${hero.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HeroSection;

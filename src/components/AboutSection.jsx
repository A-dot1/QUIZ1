import { Container, Row, Col } from 'react-bootstrap';
import about from '../data/About';
import './AboutSection.css';

function AboutSection() {
  return (
    <section className="about-section py-5 bg-light">
      {/* Blurred Background Image */}
      <div
        className="about-background"
        style={{
          backgroundImage: `url(${about.backgroundImage})`
        }}
      />

      {/* Content */}
      <Container className="about-content">
        <Row className="justify-content-center">
          <Col lg={8}>
            <h2 className="text-center mb-4 fw-bold">{about.title}</h2>
            <div className="lead text-muted">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.id}
                  className={index === about.paragraphs.length - 1 ? 'mb-0' : ''}
                  dangerouslySetInnerHTML={{ __html: paragraph.text }}
                />
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;

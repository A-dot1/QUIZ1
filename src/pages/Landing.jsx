import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';
import { Container, Row, Col } from 'react-bootstrap';
import highlights from '../data/Highlights';

function Landing() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <FeaturedProducts />

      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5 fw-bold">Why Choose Us</h2>
          <Row xs={1} md={2} className="g-4">
            {highlights.map((highlight, index) => (
              <Col key={highlight.id}>
                <div className="d-flex align-items-start">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-light me-3"
                    style={{
                      minWidth: '50px',
                      width: '50px',
                      height: '50px',
                      backgroundColor: 'var(--primary-color)',
                      fontSize: '1.25rem'
                    }}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <h5 className="fw-bold mb-2">{highlight.title}</h5>
                    <p className="text-secondary mb-0">{highlight.description}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Testimonials />
    </div>
  );
}

export default Landing;

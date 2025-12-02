import { Container, Row, Col, Card } from 'react-bootstrap';
import testimonials from '../data/Testimonials';

function Testimonials() {
  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5 fw-bold">What Our Customers Say</h2>
        <Row xs={1} md={2} className="g-4">
          {testimonials.map(testimonial => (
            <Col key={testimonial.id}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="mb-3">
                    <span className="text-warning">
                      {renderStars(testimonial.rating)}
                    </span>
                  </div>
                  <Card.Text className="mb-4 fst-italic">
                    "{testimonial.review}"
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <strong className="d-block">{testimonial.name}</strong>
                      <small className="text-muted">{testimonial.date}</small>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <div className="text-center mt-4">
          <p className="text-muted">
            <small>Real reviews from Facebook</small>
          </p>
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;

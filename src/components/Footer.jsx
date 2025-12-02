import { Container, Row, Col } from 'react-bootstrap';
import businessInfo from '../data/BusinessInfo';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">{businessInfo.name}</h5>
            <p>
              {businessInfo.tagline}
            </p>
          </Col>

          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="bi bi-geo-alt-fill me-2"></i>
                {businessInfo.contact.address}
              </li>
              <li className="mb-2">
                <i className="bi bi-telephone-fill me-2"></i>
                {businessInfo.contact.phone}
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope-fill me-2"></i>
                {businessInfo.contact.email}
              </li>
            </ul>
          </Col>

          <Col md={4}>
            <h5 className="fw-bold mb-3">Business Hours</h5>
            <p>
              {businessInfo.hours.weekdays}
              <br />
              {businessInfo.hours.weekend}
            </p>
            <p className="small mb-3">
              {businessInfo.type}
            </p>
            <div className="d-flex gap-3">
              <a
                href={businessInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
                style={{ fontSize: '1.5rem' }}
              >
                <i className="bi bi-facebook"></i>
              </a>
            </div>
          </Col>
        </Row>

        <hr className="my-4 bg-secondary" />

        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy; {currentYear} {businessInfo.name}. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;

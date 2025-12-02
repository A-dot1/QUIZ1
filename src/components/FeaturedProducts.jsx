import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import products from '../data/Products';

function FeaturedProducts() {
  const featuredProducts = products.filter(product => product.featured);

  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5 fw-bold">Featured Products</h2>
        <Row xs={1} md={2} lg={4} className="g-4">
          {featuredProducts.map(product => (
            <Col key={product.id}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '0.375rem 0.375rem 0 0'
                  }}
                />
                <Card.Body className="d-flex flex-column">
                  <div className="mb-2">
                    <span className="badge bg-secondary">{product.category}</span>
                  </div>
                  <Card.Title className="h5">{product.name}</Card.Title>
                  <Card.Text className="text-muted flex-grow-1">
                    {product.description}
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span className="h5 mb-0 text-primary">{product.price}</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <div className="text-center mt-5">
          <Button
            as={Link}
            to="/products"
            variant="outline-primary"
            size="lg"
            className="px-4"
          >
            View All Products
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProducts;

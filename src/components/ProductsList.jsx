import { Container, Row, Col, Card } from 'react-bootstrap';
import products from '../data/Products';

function ProductsList() {
  const categories = [...new Set(products.map(product => product.category))];

  return (
    <section className="py-5">
      <Container>
        <h1 className="text-center mb-5 fw-bold">Our Products</h1>

        {categories.map(category => {
          const categoryProducts = products.filter(
            product => product.category === category
          );

          return (
            <div key={category} className="mb-5">
              <h2 className="mb-4 text-primary">{category}</h2>
              <Row xs={1} md={2} lg={3} className="g-4">
                {categoryProducts.map(product => (
                  <Col key={product.id}>
                    <Card className="h-100 shadow-sm">
                      <Card.Img
                        variant="top"
                        src={product.image}
                        alt={product.name}
                        style={{
                          height: '220px',
                          objectFit: 'cover',
                          borderRadius: '0.375rem 0.375rem 0 0'
                        }}
                      />
                      <Card.Body className="d-flex flex-column">
                        <div className="mb-2">
                          <span className="badge bg-secondary">
                            {product.category}
                          </span>
                        </div>
                        <Card.Title className="h5">{product.name}</Card.Title>
                        <Card.Text className="text-muted flex-grow-1">
                          {product.description}
                        </Card.Text>
                        <div className="d-flex justify-content-between align-items-center mt-2">
                          <span className="h5 mb-0 text-primary">
                            {product.price}
                          </span>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          );
        })}
      </Container>
    </section>
  );
}

export default ProductsList;

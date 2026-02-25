import React from "react";
import { Container, Row, Col, Card, Button, Carousel, Badge } from "react-bootstrap";


const Home = () => {
  return (
    <div className="home-page">
      <section className="home-hero">
        <Carousel fade indicators controls className="home-carousel">
          <Carousel.Item>
            <div className="home-slide">
              <img className="home-img" src="/imagesfe/Slide7.jpg" alt="Coffee slide 1" />
              <div className="home-slide-overlay" />
              <div className="home-slide-content">
                <Badge className="home-badge">Freshly Brewed Daily</Badge>
                <h1 className="home-title">Coffee Heaven</h1>
                <p className="home-subtitle">
                  Where every cup feels like home — handcrafted drinks, warm atmosphere, and simple comfort.
                </p>
                <div className="home-cta">
                  <Button className="home-btn" variant="dark" href="/menu">
                    View Menu
                  </Button>
                  <Button className="home-btn-outline" variant="outline-light" href="/contact">
                    Contact Us
                  </Button>
                </div>
                <div className="home-stats">
                  <div className="home-stat">
                    <div className="home-stat-num">20+</div>
                    <div className="home-stat-label">Signature drinks</div>
                  </div>
                  <div className="home-stat">
                    <div className="home-stat-num">100%</div>
                    <div className="home-stat-label">Quality beans</div>
                  </div>
                  <div className="home-stat">
                    <div className="home-stat-num">7/7</div>
                    <div className="home-stat-label">Open weekly</div>
                  </div>
                </div>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="home-slide">
              <img className="home-img" src="/imagesfe/slide6.jpg" alt="Coffee slide 2"  />
              <div className="home-slide-overlay" />
              <div className="home-slide-content">
                <Badge className="home-badge">Cozy • Calm • Premium</Badge>
                <h2 className="home-title">A place to slow down</h2>
                <p className="home-subtitle">
                  Great coffee, soft music, and a comfortable space for friends, work, or quiet moments.
                </p>
                <div className="home-cta">
                  <Button className="home-btn" variant="dark" href="/menu">
                    Order From Menu
                  </Button>
                </div>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="home-slide">
              <img className="home-img" src="/imagesfe/Slide4.jpg" alt="Coffee slide 3" />
              <div className="home-slide-overlay" />
              <div className="home-slide-content">
                <Badge className="home-badge">Desserts & Snacks</Badge>
                <h2 className="home-title">Perfect pairings</h2>
                <p className="home-subtitle">
                  From sweet bites to warm pastries — the ideal match for your favorite brew.
                </p>
                <div className="home-cta">
                  <Button className="home-btn" variant="dark" href="/menu">
                    Explore Menu
                  </Button>
                </div>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
      </section>

      <section className="home-section">
        <Container>
          <Row className="g-4 align-items-stretch">
            <Col md={4}>
              <Card className="home-feature-card">
                <Card.Body>
                  <div className="home-feature-title">Premium Beans</div>
                  <div className="home-feature-text">
                    Carefully selected beans for balanced flavor, smooth aroma, and consistent quality.
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="home-feature-card">
                <Card.Body>
                  <div className="home-feature-title">Handcrafted Drinks</div>
                  <div className="home-feature-text">
                    Espresso classics and signature recipes prepared with care, every single time.
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="home-feature-card">
                <Card.Body>
                  <div className="home-feature-title">Warm Atmosphere</div>
                  <div className="home-feature-text">
                    A comfortable café space to relax, meet friends, or get focused work done.
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="home-section">
        <Container>
          <Row className="g-4 align-items-center">
            <Col lg={6}>
              <div className="home-story">
                <h2 className="home-h2">Our Story</h2>
                <p className="home-p">
                  Coffee Haven was built around one idea: make great coffee feel simple and welcoming.
                  We focus on clean flavors, friendly service, and a space you want to come back to.
                </p>
                <p className="home-p">
                  Whether you’re starting your morning, taking a break, or meeting someone special,
                  we’re here to make the moment better — one cup at a time.
                </p>
                <div className="home-cta">
                  <Button className="home-btn" variant="dark" href="/about">
                    Learn More
                  </Button>
                  <Button className="btn-dark" variant="outline-dark" href="/menu">
                    See Menu
                  </Button>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="home-image-wrap">
                
              <img
  src="/imagesfe/slide6.jpg"
  className="home-about-img"
  style={{ height: "360px", width: "100%", objectFit: "cover" }}
  alt="Cafe"
/>

              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="home-section home-section-alt">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <Card className="home-product-card">
                <Card.Img className="home-product-img" variant="top" src="/imagesfe/img2.jpg" alt="Latte" />
                <Card.Body>
                  <Card.Title className="home-card-title">Creamy Latte</Card.Title>
                  <Card.Text className="home-card-text">Smooth, comforting, and perfectly balanced.</Card.Text>
                  <Button className="home-btn" variant="dark" href="/menu">
                    Order
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="home-product-card">
                <Card.Img className="home-product-img" variant="top" src="/imagesfe/img3.jpg" alt="Espresso" />
                <Card.Body>
                  <Card.Title className="home-card-title">Bold Espresso</Card.Title>
                  <Card.Text className="home-card-text">Strong, rich, and made for true coffee lovers.</Card.Text>
                  <Button className="home-btn" variant="dark" href="/menu">
                    Order
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="home-product-card">
                <Card.Img className="home-product-img" variant="top" src="/imagesfe/img4.jpg" alt="Mocha" />
                <Card.Body>
                  <Card.Title className="home-card-title">Mocha Delight</Card.Title>
                  <Card.Text className="home-card-text">A sweet chocolate touch with espresso depth.</Card.Text>
                  <Button className="home-btn" variant="dark" href="/menu">
                    Order
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mt-5 g-4">
            <Col md={6}>
              <Card className="home-quote-card">
                <Card.Body>
                  <div className="home-quote">
                    “The best coffee spot in town — calm vibe and drinks that always taste perfect.”
                  </div>
                  <div className="home-quote-author">— Customer Review</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="home-quote-card">
                <Card.Body>
                  <div className="home-quote">
                    “Friendly staff, cozy atmosphere, and great desserts. A place you’ll keep returning to.”
                  </div>
                  <div className="home-quote-author">— Customer Review</div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;

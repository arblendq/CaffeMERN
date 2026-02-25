

import React, { useEffect, useState } from "react";
import { Container, Row, Col, Image, Button, Collapse } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import Menu from "./Menu";

const About = () => {

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const openFromReadAll = params.get("showMenu") === "1";

  const [showMenu, setShowMenu] = useState(openFromReadAll);

  useEffect(() => {
    setShowMenu(openFromReadAll);
  }, [openFromReadAll]);

  return (
    <Container className="mt-5">

      <Row className="align-items-center">
        <Col md={6}>
          <h1>About Us</h1>

                   <p>
  Welcome to Coffee Heaven, a place where passion for coffee meets a warm and
  inviting atmosphere. Our café was created with the idea of bringing people
  together through high-quality beverages, delicious food, and a relaxing
  environment where every guest feels at home. We carefully select our coffee
  beans to ensure rich flavor, balanced aroma, and consistent quality in every
  cup we serve.

  <br /><br />

  At Coffee Haven, we believe that coffee is more than just a drink — it is an
  experience. From classic espresso-based drinks to creative specialty recipes,
  our menu is designed to satisfy both traditional coffee lovers and those
  looking to try something new. Our team focuses on craftsmanship and attention
  to detail, ensuring that each order is prepared with care and dedication.

  <br /><br />

  Beyond great coffee, we aim to create a welcoming space where people can meet,
  work, study, or simply take a moment to relax. Whether you are starting your
  morning with energy or enjoying a quiet afternoon break, Coffee Haven is
  dedicated to offering comfort, quality, and memorable moments for everyone
  who walks through our doors.
</p>

          <Button
            variant="dark"
            onClick={() => setShowMenu(prev => !prev)}
          >
            {showMenu ? "Hide Menu" : "Show Menu"}
          </Button>
        </Col>

        <Col md={6}>
          <Image src="/imagesfe/slide1.jpg" fluid rounded />
        </Col>
      </Row>

      <Collapse in={showMenu}>
        <div className="mt-4">
          <Menu />
        </div>
      </Collapse>

    </Container>
  );
};

export default About;

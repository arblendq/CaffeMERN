// // import React from "react";
// // import { Container, Row, Col } from "react-bootstrap";

// // const Footer = () => {
// //   return (
// //     <footer className="footer">

// //       <Container>
// //         <Row>
// //           <Col md={4}>
// //             <h5>Coffee House</h5>
// //             <p>Best coffee in town. Fresh beans, cozy atmosphere.</p>
// //           </Col>

// //           <Col md={4}>
// //             <h5>Opening Hours</h5>
// //             <p>Mon - Fri: 8:00 - 22:00</p>
// //             <p>Sat - Sun: 9:00 - 23:00</p>
// //           </Col>

// //           <Col md={4}>
// //             <h5>Contact</h5>
// //             <p>Email: info@coffeeheaven.com</p>
// //             <p>Phone: +355 69 000 0000</p>
// //           </Col>
// //         </Row>

// //         <Row className="mt-3">
// //           <Col className="text-center">
// //             <p>© 2026 Coffee Heaven. All rights reserved.</p>
// //           </Col>
// //         </Row>
// //       </Container>
// //     </footer>
// //   );
// // };

// // export default Footer;

// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";

// const Footer = () => {
//   return (
//     <footer className="footer">

//       <Container>

//         <Row className="footer-top">

//           <Col md={4} className="footer-col">
//             <h5>Coffee Heaven</h5>
//             <p>
//               Premium coffee experience. Fresh beans, cozy atmosphere,
//               crafted with passion.
//             </p>
//           </Col>

//           <Col md={4} className="footer-col">
//             <h5>Opening Hours</h5>
//             <p>Mon - Fri: 8:00 - 22:00</p>
//             <p>Sat - Sun: 9:00 - 23:00</p>
//           </Col>

//           <Col md={4} className="footer-col">
//             <h5>Contact</h5>
//             <p>Email: info@coffeeheaven.com</p>
//             <p>Phone: +355 69 000 0000</p>
//           </Col>

//         </Row>

//         <div className="footer-divider"></div>

//         <Row>
//           <Col className="text-center">
//             <p className="footer-copy">
//               © 2026 Coffee Heaven — Crafted with ☕
//             </p>
//           </Col>
//         </Row>

//       </Container>

//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="footer footer-pro">
      <Container fluid className="footer-fluid">

        <div className="footer-pro-inner">
          <Row className="g-4">
            <Col md={4}>
              <h5 className="footer-pro-title">Coffee Heaven</h5>
              <p className="footer-pro-text">
                Premium coffee experience. Fresh beans, cozy atmosphere, crafted
                daily.
              </p>
            </Col>

            <Col md={4}>
              <h5 className="footer-pro-title">Opening Hours</h5>
              <p className="footer-pro-text">Mon - Fri: 8:00 - 22:00</p>
              <p className="footer-pro-text">Sat - Sun: 9:00 - 23:00</p>
            </Col>

            <Col md={4}>
              <h5 className="footer-pro-title">Contact</h5>
              <p className="footer-pro-text">
                Email:{" "}
                <a className="footer-pro-link" href="mailto:info@coffeeheaven.com">
                  info@coffeeheaven.com
                </a>
              </p>
              <p className="footer-pro-text">
                Phone:{" "}
                <a className="footer-pro-link" href="tel:+355690000000">
                  +355 69 000 0000
                </a>
              </p>
            </Col>
          </Row>

          <div className="footer-pro-divider" />

          <div className="footer-pro-bottom">
            <span className="footer-pro-copy">
              © 2026 Coffee Heaven. All rights reserved.
            </span>

            <div className="footer-pro-mini">
              <a className="footer-pro-link" href="/menu">Menu</a>
              <span className="footer-pro-dot">•</span>
              <a className="footer-pro-link" href="/contact">Contact</a>
              <span className="footer-pro-dot">•</span>
              <a className="footer-pro-link" href="/about">About</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

import React from "react";
import { Link } from "react-router-dom";

import {
  Button,
  NavItem,
  NavLink,
  Nav,
  Container,
  Row,
  Col,
} from "reactstrap";
import { whatsappLink } from "config/contact";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_E164,
  SLOGAN,
  X_HANDLE,
  X_PROFILE_URL,
} from "data/site";

class CardsFooter extends React.Component {
  render() {
    return (
      <>
        <footer className="footer has-cards">
          <Container>
            <Row className="row-grid align-items-center my-md">
              <Col lg="6">
                <h3 className="text-primary font-weight-light mb-2">
                  Right Angle Tech LLC
                </h3>
                <h4 className="mb-0 font-weight-light">
                  {SLOGAN} Call, email, or message us on WhatsApp.
                </h4>
              </Col>
              <Col className="text-lg-center btn-wrapper" lg="6">
                <Button
                  className="btn-icon-only rounded-circle"
                  color="success"
                  href={whatsappLink(
                    "Hello Right Angle Tech, I would like to discuss a project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <span className="btn-inner--icon">
                    <i className="fa fa-whatsapp" />
                  </span>
                </Button>
                <Button
                  className="btn-icon-only rounded-circle ml-1"
                  color="default"
                  href={`tel:${PHONE_E164}`}
                  aria-label={`Call ${PHONE_DISPLAY}`}
                >
                  <span className="btn-inner--icon">
                    <i className="fa fa-phone" />
                  </span>
                </Button>
                <Button
                  className="btn-icon-only rounded-circle ml-1"
                  color="default"
                  href={`mailto:${EMAIL}`}
                  aria-label="Email"
                >
                  <span className="btn-inner--icon">
                    <i className="fa fa-envelope" />
                  </span>
                </Button>
                <Button
                  className="btn-icon-only rounded-circle ml-1"
                  color="default"
                  href={X_PROFILE_URL}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={`${X_HANDLE} on X`}
                >
                  <span className="btn-inner--icon">
                    <i className="fab fa-x-twitter" />
                  </span>
                </Button>
              </Col>
            </Row>
            <hr />
            <Row className="align-items-center justify-content-md-between">
              <Col md="6">
                <Nav className="nav-footer justify-content-end">
                  <NavItem>
                    <NavLink href="/#about">About</NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink tag={Link} to="/blog">
                      Blog
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink href="/#contact">Contact</NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      href={X_PROFILE_URL}
                      target="_blank"
                      rel="me noopener noreferrer"
                    >
                      {X_HANDLE}
                    </NavLink>
                  </NavItem>
                </Nav>
              </Col>
            </Row>
          </Container>
        </footer>
      </>
    );
  }
}

export default CardsFooter;

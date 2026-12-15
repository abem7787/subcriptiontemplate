import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import { FAQS, X_HANDLE, X_PROFILE_URL } from "data/site";

export function FaqSection() {
  return (
    <section id="faq" className="section section-lg pt-0" style={{ scrollMarginTop: "6rem" }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg="8">
            <h2 className="display-3 text-center">Questions businesses ask</h2>
            <p className="lead text-muted text-center">
              Straight answers about one-person companies, larger teams, Grok
              plans, and how an ad becomes an inquiry.
            </p>
            {FAQS.map((item) => (
              <div key={item.question} className="mt-4">
                <h3 className="h4 mb-2">{item.question}</h3>
                <p className="text-muted mb-0 faq-answer">{item.answer}</p>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export function XProfileSection() {
  return (
    <section id="on-x" className="section pt-0" style={{ scrollMarginTop: "11rem" }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg="8">
            <a
              href={X_PROFILE_URL}
              target="_blank"
              rel="me noopener noreferrer"
              className="d-block"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Card className="shadow border-0 card-lift--hover">
                <CardBody className="p-5 text-center">
                  <i className="fab fa-x-twitter fa-3x text-primary mb-3" aria-hidden="true" />
                  <h2 className="display-4 mb-2">On X</h2>
                  <p className="lead text-muted">
                    Notes from Right Angle Tech are on {X_HANDLE}. Open the account
                    to read them and follow along.
                  </p>
                  <span className="btn btn-primary btn-lg">
                    <i className="fab fa-x-twitter mr-2" aria-hidden="true" />
                    Open {X_HANDLE} on X
                  </span>
                </CardBody>
              </Card>
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

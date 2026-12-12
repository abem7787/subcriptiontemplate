import React from "react";
import { Col, Container, Row } from "reactstrap";
import { FAQS } from "data/site";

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
                <p className="text-muted mb-0">{item.answer}</p>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

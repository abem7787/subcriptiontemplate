import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Badge,
  Button,
} from "reactstrap";
import DemoNavbar from "components/Navbars/DemoNavbar.js";
import CardsFooter from "components/Footers/CardsFooter.js";
import WhatsAppButton from "components/WhatsAppButton.js";
import { getArticle } from "data/articles";

const ArticlePage = () => {
  const { id } = useParams();
  const article = getArticle(id);

  if (!article) {
    return (
      <>
        <DemoNavbar />
        <Container className="pt-7">
          <h1 className="h3">Article not found</h1>
          <Button color="info" tag={Link} to="/blog">
            Back to Blog
          </Button>
        </Container>
      </>
    );
  }

  return (
    <>
      <DemoNavbar />
      <main className="pt-7">
        <Container>
          <Row className="justify-content-center">
            <Col md="10">
              <Card className="shadow border-0 mb-5">
                <CardBody className="p-5">
                  <Badge color="info" pill className="mb-2">
                    {article.category}
                  </Badge>
                  <p className="text-muted small">{article.date}</p>
                  <CardTitle tag="h1" className="h2">
                    {article.title}
                  </CardTitle>
                  {article.excerpt ? (
                    <p className="lead text-muted">{article.excerpt}</p>
                  ) : null}
                  {Array.isArray(article.content) ? (
                    article.content.map((section, index) => (
                      <div key={index} className="mb-4">
                        {section.subtitle && (
                          <h2 className="h5 mb-2">{section.subtitle}</h2>
                        )}
                        <CardText>
                          {typeof section.text === "string"
                            ? section.text
                            : section.text && typeof section.text.text === "string"
                            ? section.text.text
                            : ""}
                        </CardText>
                      </div>
                    ))
                  ) : (
                    <CardText>{article.content}</CardText>
                  )}
                  <Button color="primary" tag={Link} to="/blog">
                    Back to Blog
                  </Button>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
      <CardsFooter />
      <WhatsAppButton />
    </>
  );
};

export default ArticlePage;

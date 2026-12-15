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
import PostOnX from "components/PostOnX";
import { X_HANDLE, X_PROFILE_URL } from "data/site";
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
                  <p className="text-muted small mb-1">{article.date}</p>
                  <p className="small mb-3">
                    <a
                      href={X_PROFILE_URL}
                      target="_blank"
                      rel="me noopener noreferrer"
                    >
                      {X_HANDLE}
                    </a>
                  </p>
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
                  <div className="mt-2">
                    <Button color="primary" tag={Link} to="/blog" className="mr-2 mb-2">
                      Back to Blog
                    </Button>
                    <PostOnX article={article} className="mb-2" />
                    <p className="text-muted small mt-2 mb-0">
                      Opens X with this article ready to post. Sign in as {X_HANDLE} to publish it on that account.
                    </p>
                  </div>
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

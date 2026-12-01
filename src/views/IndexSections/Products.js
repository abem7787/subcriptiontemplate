import React from "react";
import { Badge, Button, Card, Col, Container, Row } from "reactstrap";
import "../../assets/css/products.css";
import { whatsappLink, WHATSAPP_DISPLAY } from "../../config/contact";
import aiServerImage from "../../assets/img/products/ai-server-solution.jpg";
import nvidiaGpuImage from "../../assets/img/products/nvidia-rtx-pro-6000.png";
import dellServerImage from "../../assets/img/products/dell-poweredge-r360.png";
import synologyNasImage from "../../assets/img/products/synology-ds3622xs.png";

const PRODUCTS = [
  {
    id: "complete-ai-server",
    name: "Complete AI Server Solution",
    tagline: "Power Your Innovation",
    description:
      "A high-performance AI server package built with NVIDIA RTX PRO GPUs for AI, machine learning, and demanding enterprise workloads.",
    features: [
      "NVIDIA RTX PRO 6000 Blackwell GPUs",
      "Enterprise-Grade Server",
      "Scalable Storage & Networking",
      "Installation & Support",
    ],
    price: "$21,000",
    category: "Solution",
    ctaLabel: "Request a Quote",
    image: aiServerImage,
    accent: "linear-gradient(135deg, #5e72e4 0%, #825ee4 100%)",
  },
  {
    id: "nvidia-rtx-pro-6000",
    name: "NVIDIA RTX PRO 6000 Blackwell",
    tagline: "The Ultimate AI GPU",
    description:
      "Next-generation performance for AI, rendering, and professional workloads that need maximum compute.",
    features: [
      "96GB GDDR7 Memory",
      "Fifth-Gen Tensor Cores",
      "Maximum Performance",
      "Built for AI & Rendering",
    ],
    price: "$17,000",
    category: "GPU",
    ctaLabel: "Order on WhatsApp",
    image: nvidiaGpuImage,
    accent: "linear-gradient(135deg, #11cdef 0%, #1171ef 100%)",
  },
  {
    id: "dell-poweredge-r360",
    name: "Dell PowerEdge R360",
    tagline: "Enterprise Server for Business",
    description:
      "A reliable, scalable, and efficient server for your business infrastructure and growing workloads.",
    features: [
      "Intel Xeon Scalable Processors",
      "Flexible Storage Options",
      "Ideal for Virtualization & Cloud",
      "Reliable & Efficient Design",
    ],
    price: "$6,699",
    category: "Server",
    ctaLabel: "Order on WhatsApp",
    image: dellServerImage,
    accent: "linear-gradient(135deg, #fb6340 0%, #fbb140 100%)",
  },
  {
    id: "synology-ds3622xs",
    name: "Synology DS3622xs+",
    tagline: "Secure. Scalable. Reliable.",
    description:
      "Powerful NAS for data backup, surveillance, and business storage that scales up to 25 drives.",
    features: [
      "Up to 25 Drives",
      "High Performance",
      "Advanced Data Protection",
      "Business Backup & Surveillance",
    ],
    price: "$7,799",
    category: "NAS",
    ctaLabel: "Order on WhatsApp",
    image: synologyNasImage,
    accent: "linear-gradient(135deg, #2dce89 0%, #2dcecc 100%)",
  },
];

const CHOOSE_POINTS = [
  {
    title: "Premium Technology from the USA",
    description: "Enterprise-grade hardware sourced from trusted US suppliers.",
    icon: "fa fa-star",
  },
  {
    title: "Competitive Pricing",
    description: "Fair, transparent pricing with no hidden surprises.",
    icon: "fa fa-tag",
  },
  {
    title: "Professional Installation & Support",
    description: "We help you deploy, configure, and maintain your systems.",
    icon: "fa fa-wrench",
  },
  {
    title: "Customized Solutions for Business and Home",
    description: "Every setup is tailored to your space, team, and goals.",
    icon: "fa fa-cubes",
  },
];

const POLICIES = [
  {
    title: "9-Day Initial Return",
    description:
      "You have 9 days from delivery to request an initial return. Products must be in original condition and packaging. Return shipping and any applicable restocking fees are the customer's responsibility.",
    icon: "fa fa-undo",
  },
  {
    title: "Manufacturer Warranty",
    description:
      "Every product is covered by its manufacturer's warranty. Our team helps you register, file, and track warranty claims directly with the manufacturer.",
    icon: "fa fa-shield",
  },
  {
    title: "Express Shipping",
    description:
      "Express delivery typically arrives in 5–9 business days. Express service costs more than standard shipping, and your exact rate is quoted before payment.",
    icon: "fa fa-truck",
  },
];

function productMessage(product) {
  return `Hello Right Angle Tech, I am interested in the ${product.name} starting at ${product.price} USD. Could you help me with ${product.ctaLabel === "Request a Quote" ? "a quote" : "placing an order"}?`;
}

const Products = () => {
  return (
    <section id="products" className="section section-lg rat-products-section">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg="9">
            <span className="rat-products-eyebrow">Enterprise Hardware</span>
            <h2 className="display-3 rat-products-title">
              Data Center &amp; AI Hardware
            </h2>
            <p className="lead text-muted mt-3">
              Premium technology sourced from the USA, configured and supported
              for your business. Enterprise-grade performance, professional
              service, and local support.
            </p>
            <div className="mt-4">
              <span className="rat-trust-pill">
                <i className="fa fa-bolt" /> High Performance
              </span>
              <span className="rat-trust-pill">
                <i className="fa fa-life-ring" /> Reliable Support
              </span>
              <span className="rat-trust-pill">
                <i className="fa fa-map-marker" /> Local Service
              </span>
            </div>
          </Col>
        </Row>

        <Row className="mt-5">
          {PRODUCTS.map((product) => (
            <Col
              key={product.id}
              lg="3"
              md="6"
              className="mb-4 d-flex align-items-stretch"
            >
              <Card className="rat-product-card">
                <div
                  className="rat-product-accent"
                  style={{ background: product.accent }}
                />
                <div className="rat-product-media">
                  <Badge color="light" pill className="rat-product-category">
                    {product.category}
                  </Badge>
                  <img
                    alt={product.name}
                    className="rat-product-image"
                    loading="lazy"
                    src={product.image}
                  />
                </div>
                <div className="rat-product-body">
                  <h4 className="rat-product-name">{product.name}</h4>
                  <div className="rat-product-tagline">{product.tagline}</div>
                  <p className="rat-product-description">{product.description}</p>
                  <ul className="rat-product-features">
                    {product.features.map((feature) => (
                      <li key={feature}>
                        <i className="fa fa-check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rat-product-price-wrap">
                    <span className="rat-product-price-note">Starting at</span>
                    <div className="rat-product-price">
                      {product.price}{" "}
                      <small className="text-muted font-weight-normal">USD</small>
                    </div>
                    <Button
                      className="rat-whatsapp-btn"
                      href={whatsappLink(productMessage(product))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.ctaLabel} for ${product.name} on WhatsApp`}
                    >
                      <i className="fa fa-whatsapp" />
                      {product.ctaLabel}
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-5 align-items-center">
          <Col lg="5" className="mb-4 mb-lg-0">
            <div className="rat-choose-panel">
              <h3 className="text-white mb-4">Why Choose Right Angle Tech?</h3>
              {CHOOSE_POINTS.map((point) => (
                <div key={point.title} className="rat-choose-item">
                  <div className="rat-choose-icon">
                    <i className={point.icon} />
                  </div>
                  <div>
                    <h5>{point.title}</h5>
                    <p>{point.description}</p>
                  </div>
                </div>
              ))}
              <Button
                className="rat-whatsapp-btn mt-4"
                size="lg"
                href={whatsappLink(
                  "Hello Right Angle Tech, I would like help choosing the right hardware solution for my business."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-whatsapp" />
                Partner with Us Today
              </Button>
            </div>
          </Col>
          <Col lg="7">
            <Row>
              {POLICIES.map((policy) => (
                <Col key={policy.title} md="6" className="mb-4 d-flex">
                  <div className="rat-policy-card">
                    <div className="rat-policy-icon">
                      <i className={policy.icon} />
                    </div>
                    <h5>{policy.title}</h5>
                    <p>{policy.description}</p>
                  </div>
                </Col>
              ))}
              <Col md="6" className="mb-4 d-flex">
                <div className="rat-policy-card rat-policy-callout">
                  <div className="rat-policy-icon" style={{ color: "#1da851", background: "rgba(37, 211, 102, 0.14)" }}>
                    <i className="fa fa-whatsapp" />
                  </div>
                  <h5>Order &amp; Payment</h5>
                  <p>
                    Message us on WhatsApp at{" "}
                    <a
                      href={whatsappLink(
                        "Hello Right Angle Tech, I would like to place an order."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>{" "}
                    to confirm availability, shipping, and payment. We accept
                    major credit cards and Zelle.
                  </p>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Products;

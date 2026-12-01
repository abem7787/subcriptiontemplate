import React from "react";
import "../assets/css/products.css";
import {
  whatsappLink,
  WHATSAPP_DISPLAY,
  DEFAULT_WHATSAPP_MESSAGE,
} from "../config/contact";

const WhatsAppButton = () => (
  <a
    className="rat-whatsapp-float"
    href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Chat with Right Angle Tech on WhatsApp at ${WHATSAPP_DISPLAY}`}
  >
    <i className="fa fa-whatsapp" />
    <span>Chat with us</span>
  </a>
);

export default WhatsAppButton;

import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "../styles/WhatsAppButton.css";

function WhatsAppButton() {
  const phoneNumber = "919876543210"; // Replace with your WhatsApp number

  const message =
    "Hello! I am interested in your jewellery collection. I would like to know more about your products.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
    >
      <FaWhatsapp />
      <span>Order on WhatsApp</span>
    </a>
  );
}

export default WhatsAppButton;
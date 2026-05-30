import { Link } from "react-router-dom";
import React from "react";

const featuresData = [
  {
    id: 1,
    iconSrc: "/images/icon/icon_1.svg", // Suggested: API-related icon (e.g., network or link symbol)
    title: "Comprehensive API",
    description: "Enable order creation, tracking, and updates with ease.",
  },
  {
    id: 2,
    iconSrc: "/images/icon/icon_2.svg", // Suggested: JSON-related icon (e.g., file with brackets)
    title: "Easy-to-Use JSON",
    description: "Simple, consistent JSON structure for quick integration.",
  },
  {
    id: 3,
    iconSrc: "/images/icon/icon_3.svg", // Suggested: Webhook-related icon (e.g., bell or notification)
    title: "Webhook Support",
    description: "Receive real-time notifications for delivery updates.",
  },
  {
    id: 4,
    iconSrc: "/images/icon/icon_4.svg", // Suggested: Sandbox-related icon (e.g., test tube or environment)
    title: "Sandbox Environment",
    description:
      "Test integrations securely in a developer-friendly environment.",
  },
  {
    id: 5,
    iconSrc: "/images/icon/icon_5.svg", // Suggested: Documentation-related icon (e.g., book or guide)
    title: "Extensive Documentation",
    description: "Step-by-step guides and examples to get started quickly.",
  },
  {
    id: 6,
    iconSrc: "/images/icon/icon_6.svg", // Suggested: Checkout-related icon (e.g., cart or checkout icon)
    title: "Checkout Integration",
    description: "Add delivery options directly to your e-commerce checkout.",
  },
  {
    id: 7,
    iconSrc: "/images/icon/icon_7.svg", // Suggested: Tracking-related icon (e.g., map pin or tracking line)
    title: "Live Tracking",
    description: "Embed delivery tracking functionality into your platform.",
  },
  {
    id: 8,
    iconSrc: "/images/icon/icon_8.svg", // Suggested: Report-related icon (e.g., chart or graph)
    title: "Custom Reports",
    description: "Pull delivery data for custom dashboards and tools.",
  },
];

const Features = () => {
  return (
    <>
      {featuresData.map((feature) => (
        <div
          key={feature.id}
          className={`col-lg-4 col-md-6 mt-40 lg-mt-30 d-flex`}
          data-aos="fade-up"
          data-aos-delay={`${feature.id * 100}`}
        >
          <div
            className="card-style-three border-0"
            style={{
              backgroundColor: "#D3D3D3",
            }}
          >
            <h4 className="mt-25 mb-20">{feature.title}</h4>
            <p className="mb-50 text-black">{feature.description}</p>
          </div>
          {/* /.card-style-three */}
        </div>
      ))}
    </>
  );
};

export default Features;

import React from "react";
import Seo from "../../components/common/Seo";
import DefaulHeader from "../../components/header/DefaulHeader";
import Footer from "@/components/footer/Footer";
import { Link } from "react-router-dom";

const PartnerWithUs = () => {
  const partnerOptions = [
    {
      id: 1,
      title: "Scale Your Business with AfriDelivery.",
      subtitle: "Reach thousands of new customers and grow your revenue by up to 40%.",
      points: [
        {
          heading: "Customer Reach",
          text: "Instant access to Zambia's largest active delivery customer base.",
        },
        {
          heading: "Business Tools",
          text: "Manage orders, track inventory, and analyze sales with our elite Merchant Dashboard.",
        },
        {
          heading: "Rapid Growth",
          text: "Go live and start receiving orders within 48 hours of verification.",
        },
      ],
      link: "https://merchants.afridelivery.com/",
      buttonText: "Become a Merchant",
      icon: "images/icon/icon_01.svg", // Placeholder icons, I'll see if I can find better ones or generate them
      aos: "fade-right",
      gradient: "linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(255, 107, 107, 0.05) 100%)",
      borderColor: "#FF6B6B"
    },
    {
      id: 2,
      title: "Earn K20,000+ per month.",
      subtitle: "Your vehicle, your schedule, your growth. From motorbikes to heavy-duty trucks—scale your earnings with Africa’s fastest-growing logistics network.",
      points: [
        {
          heading: "Motorbikes & Bicycles",
          text: "Earn up to K20,000/month with consistent local delivery demand.",
        },
        {
          heading: "Trucks & Vans",
          text: "Higher capacity, higher payouts. Dedicated long-haul and bulk routes available.",
        },
        {
          heading: "Payouts",
          text: "Fast, transparent payments. Track every Kwacha in real-time via the app.",
        },
      ],
      link: "https://transporters.afridelivery.com/",
      buttonText: "Join as a Transporter",
      icon: "images/icon/icon_02.svg",
      aos: "fade-left",
      gradient: "linear-gradient(135deg, rgba(78, 205, 196, 0.1) 0%, rgba(78, 205, 196, 0.05) 100%)",
      borderColor: "#4ECDC4"
    },
  ];

  return (
    <>
      <Seo pageTitle="Partner With Us" />
      <DefaulHeader />

      <div className="partner-selection-page pt-150 pb-120 lg-pt-120 bg-dark position-relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div
          className="position-absolute"
          style={{
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(255, 107, 107, 0.15) 0%, transparent 70%)',
            top: '-200px',
            right: '-100px',
            zIndex: 0
          }}
        />
        <div
          className="position-absolute"
          style={{
            width: '800px',
            height: '800px',
            background: 'radial-gradient(circle, rgba(78, 205, 196, 0.1) 0%, transparent 70%)',
            bottom: '-300px',
            left: '-200px',
            zIndex: 0
          }}
        />

        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row">
            <div className="col-xl-8 col-lg-10 m-auto text-center">
              <div className="title-style-one mb-80 lg-mb-50" data-aos="fade-up">
                <h2 className="main-title fw-500 text-white m0">
                  How do you want to <span style={{ color: '#FF6B6B' }}>partner</span> with us?
                </h2>
                <p className="fs-20 text-white opacity-75 pt-20">
                  Join the fastest-growing logistics and e-commerce network.
                </p>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            {partnerOptions.map((option) => (
              <div className="col-lg-6 col-md-10 mb-40" key={option.id} data-aos={option.aos}>
                <div
                  className="card-style-ten d-flex flex-column h-100 p-5 lg-p-4"
                  style={{
                    background: option.gradient,
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${option.borderColor}44`,
                    borderRadius: '24px',
                    transition: 'all 0.4s ease',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                  }}
                >
                  <div className="icon d-flex align-items-center justify-content-center mb-30" style={{ width: '60px', height: '60px', background: option.borderColor, borderRadius: '15px' }}>
                    <img src={option.icon} alt={option.title} className="lazy-img" style={{ width: '30px', filter: 'brightness(0) invert(1)' }} />
                  </div>
                  <h3 className="tx-dark text-white fw-500 mb-20">{option.title}</h3>
                  <p className="fs-18 text-white opacity-75 mb-40">{option.subtitle}</p>

                  <div className="features-list mb-50">
                    {option.points.map((point, i) => (
                      <div className="feature-item d-flex mb-25" key={i}>
                        <div
                          className="check-icon me-3 mt-1 d-flex align-items-center justify-content-center"
                          style={{ minWidth: '24px', height: '24px', background: option.borderColor, borderRadius: '50%', fontSize: '12px', color: 'white' }}
                        >
                          ✓
                        </div>
                        <div>
                          <h5 className="text-white fw-500 mb-5">{point.heading}</h5>
                          <p className="text-white opacity-50 m0">{point.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href={option.link}
                    className="btn-twenty-two mt-auto w-100 text-center fw-500"
                    style={{
                      background: option.borderColor,
                      color: 'white',
                      padding: '15px 30px',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      display: 'block',
                      transition: 'all 0.3s ease',
                      border: `1px solid ${option.borderColor}`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = option.borderColor;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = option.borderColor;
                      e.target.style.color = 'white';
                    }}
                  >
                    {option.buttonText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-style-ten theme-basic-footer zn2 position-relative pt-100 bg-dark">
        <div className="container">
          <div className="inner-wrapper">
            <div className="row justify-content-between">
              <div className="col-lg-3 footer-intro mb-40">
                <div className="logo">
                  <Link to="/">
                    <p className="text-lg text-white hero-heading fw-bold">
                      AfriDelivery
                    </p>
                  </Link>
                </div>
                <p className="text-white opacity-75 fs-18 mt-15 mb-45 lg-mb-10">
                  At Afridelivery, we lead the way in e-commerce, logistics, and
                  last-mile delivery, ensuring fast, efficient, and seamless
                  distribution for businesses and consumers.
                </p>
                <p className="text-white opacity-50 fs-15 m0 d-none d-lg-block">
                  © AfriOnline Inc
                </p>
              </div>
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PartnerWithUs;

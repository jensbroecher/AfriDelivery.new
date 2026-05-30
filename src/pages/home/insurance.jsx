import { Link, useLocation } from "react-router-dom";
import Seo from "../../components/common/Seo";
import DefaulHeader from "../../components/header/DefaulHeader";
import Block from "../../components/home-page/home-1/Block";
import Feature from "../../components/home-page/home-1/Feature";
import Hero from "../../components/home-page/home-1/Hero";
import Partners from "@/components/services/Partners";
import DefaultFooter from "@/components/footer/DefaultFooter";
import Footer from "@/components/footer/Footer";
import Sidebar from "../../components/home-page/home-9/Sidebar";
import { useEffect, useLayoutEffect } from "react";

const Insurance = () => {
  const ctafeatures = [
    "Order, track, and share your deliveries online.",
    "Email & Live chat support for your delivery inquiries.",
  ];

  const buttons = [
    {
      platform: "Google play",
      icon: "images/icon/playstore.svg",
      className: "windows-button",
      link: "https://play.google.com/store/apps/details?id=com.afrifood.app&hl=en",
    },
    {
      platform: "App store",
      icon: "images/icon/apple-black.svg",
      className: "ios-button",
      link: "https://apps.apple.com/zm/app/afridelivery/id1203227680",
    },
  ];
  const features = [
    { text: "Amazing communication." },
    { text: "Reliable and Efficient Services" },
    { text: "Real-Time Tracking" },
  ];
  const accordionItems = [
    {
      id: 1,
      title: "Google ads setup & management",
      content:
        "Our founders Dustin Moskovitz and Justin Rosenstein met while leading Engineering teams at Facebook.",
    },
    {
      id: 2,
      title: "Web Design & Development",
      content:
        "Our founders Dustin Moskovitz and Justin Rosenstein met while leading Engineering teams at Facebook.",
    },
    {
      id: 3,
      title: "Reputation management",
      content:
        "Our founders Dustin Moskovitz and Justin Rosenstein met while leading Engineering teams at Facebook.",
    },
  ];
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  return (
    <>
      <Seo pageTitle="Home" />
      <DefaulHeader />
      <Hero />
      <div
        className="fancy-feature-thirtySix"
        style={{ backgroundColor: " #f5f5f5", padding: "0" }}
        id="our-services"
      >
        <Feature />
      </div>
      <div
        className="fancy-feature-thirtyEight "
        style={{
          backgroundColor: "white",
          paddingBottom: "20px",
          paddingTop: "60px",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="illustration-holder position-relative pt-50 pb-50 pe-md-5 lg-mt-80">
                <img
                  src="images/media/front-1.png"
                  alt=""
                  className="lazy-img screen-two"
                />
                <img
                  src="images/media/back.png"
                  alt=""
                  className="lazy-img main-img ms-auto"
                />
                <img
                  src="images/shape/shape_139.svg"
                  alt=""
                  className="lazy-img shapes shape-one"
                />
                <img
                  src="images/shape/shape_140.svg"
                  alt=""
                  className="lazy-img shapes shape-two"
                />
              </div>{" "}
            </div>

            <div className="col-lg-6">
              <div className="block-style-seven" data-aos="fade-left">
                <div className="title-style-one">
                  <div className="sc-title text-uppercase">MOBILE APP</div>
                  <h2 className="main-title fw-500 tx-dark m0">
                    Get the AfriDelivery mobile app for the best experience
                  </h2>
                </div>
                <p className="fs-20 pt-30 pb-30 lg-pb-20">
                  Get control of all your insurance needs anywhere, anytime
                </p>
                <ul className="style-none list-item">
                  {ctafeatures.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>

                <div className="d-sm-flex align-items-center platform-button-group-three mt-55 lg-mt-30">
                  {buttons.map((button, index) => (
                    <a
                      href={button.link}
                      rel="noopener noreferrer"
                      target="_blank"
                      className={`d-flex align-items-center ${button.className}`}
                      key={index}
                    >
                      <img src={button.icon} alt="" className="lazy-img icon" />
                      <div>
                        <span>Get it on</span>
                        <strong>{button.platform}</strong>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
        <div
          className="partner-section-six position-relative"
          style={{
            backgroundColor: "white",
            marginBottom: "60px",
            marginTop: "60px",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <h3 className="title tx-dark text-center text-lg-start md-pb-10 m0">
                  <span>500+</span> Trusted Partners
                </h3>
              </div>
              <div className="col-xl-6 col-lg-7 ms-auto">
                <div className="logo-wrapper text-center d-flex justify-content-center justify-content-lg-between flex-wrap">
                  <Partners />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*
			=====================================================
				Footer
			=====================================================
			*/}
      <div className="footer-style-ten theme-basic-footer zn2 position-relative">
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
                  {/* © {new Date().getFullYear()} - {new Date().getFullYear() + 1}{" "} */}
                  © AfriOnline Inc
                </p>
              </div>
              <Footer />
            </div>
          </div>
          {/* /.inner-wrapper */}
        </div>
        {/* End .container */}
        <img
          src="/images/assets/ils_13.png"
          alt="illustration"
          className="lazy-img illustration-one"
          data-aos="fade-left"
        />
        <img
          src="/images/assets/ils_14.png"
          alt="illustration"
          className="lazy-img illustration-two"
          data-aos="fade-right"
        />
      </div>
      {/* /.footer-style-ten */}
      
      {/* Off-canvas Sidebar */}
      <Sidebar />
    </>
  );
};

export default Insurance;

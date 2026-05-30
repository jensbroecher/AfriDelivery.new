import React from "react";
import Seo from "../../components/common/Seo";
import Header from "../../components/home-page/home-6/Header";
import FooterMenu from "../../components/home-page/home-6/FooterMenu";
import CopyrightFooter2 from "../../components/footer/CopyrightFooter2";

import Partner from "../../components/feature-sass/Partner";
import Blog from "../../components/feature-sass/Blog";
import Features from "../../components/feature-sass/Features";
import Features2 from "../../components/feature-sass/Features2";
import Hero from "../../components/feature-sass/Hero";
import DefaulHeader from "@/components/header/DefaulHeader";
import { Link } from "react-router-dom";
import Footer from "@/components/footer/Footer";
import Counter from "@/components/about/Counter";
import Faq4 from "@/components/faqs/Faq4";
import FancyBanner from "@/components/home-page/home-2/FancyBanner";
import FeaturesAdd from "./Features";

const FeaturesV1 = () => {
  return (
    <>
      <Seo pageTitle="API" />
      {/* <!-- 
      =============================================
        Theme Default Menu
        ============================================== 	
      --> */}
      <DefaulHeader />
      {/* 
        =============================================
        Theme Hero Banner
        ============================================== 
        */}
      {/* /.hero-banner-two */}
      {/* 
        =============================================
        Feature Section Fifty Five
        ============================================== 
        */}
      <div className="hero-banner-seven p-30">
        <div className="bg-wrapper position-relative pt-200 pb-20 md-pt-150">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-7" data-aos="fade-right">
                <h1 className="hero-heading fw-bold  text-white mt-25">
                  Streamlining
                  <span className="position-relative ms-3 d-inline-block">
                    Last-Mile{" "}
                    <img src="/images/shape/shape_96.svg" alt="shape" />
                  </span>
                  Delivery for Your Business.
                </h1>
                <p className="text-lg mb-70 pt-35 pe-xxl-5 md-pt-30 lg-mb-40"></p>
                <Link to="/login" className="btn-fourteen fw-500 tran3s">
                  View Our Docs
                </Link>
              </div>
            </div>
            {/* End .container */}

            <div className="illustration-holder" data-aos="fade-left">
              <img
                src="/images/shape/apiiso.svg"
                alt="illustration"
                className="lazy-img main-illustration"
              />
            </div>
            {/* /.illustration-holder */}
          </div>
          {/* /.container */}
        </div>
      </div>
      <div className="fancy-feature-fiftyOne position-relative mt-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-7" data-aos="fade-right">
              <div className="title-style-five mb-65 md-mb-40">
                <div className="sc-title-two fst-italic position-relative text-white">
                  For Business Owners
                </div>
                <h2 className="main-title fw-500 text-white">
                  Effortlessly expand your delivery capabilities.
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-8 col-lg-9 ms-auto">
              <div className="ps-xxl-5" data-aos="fade-left">
                <p className="text-lg text-white opacity-75 mb-40">
                  Our last-mile logistics solutions platform is designed to
                  integrate seamlessly into your operations, ensuring your
                  customers enjoy fast, reliable, and transparent delivery
                  services.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* /.container */}
      </div>
      <FancyBanner />

      <div
        className="fancy-feature-fiftyFour mt-50 lg-mt-40"
        style={{ padding: 0 }}
      >
        <div
          className="position-relative zn2 pt-110 lg-pt-80 pb-110 lg-pb-80"
          style={{
            width: "100%",
            background: "#D3D3D3",
            padding: 0, // Remove padding to make background span the entire width
            margin: 0, // Remove any margins that might restrict the full width
          }}
        >
          <div className="container">
            <div className="row pt-40 pb-40">
              <div className="col-lg-4" data-aos="fade-right">
                <div className="title-style-one">
                  <div className="sc-title text-uppercase">Why us?</div>
                  <h2 className="main-title fw-bold tx-dark">
                    Why <span>choose</span> Us?
                  </h2>
                </div>{" "}
                {/* /.title-style-one */}
                <p className="text-lg mt-40 tx-dark lg-mt-20">
                  We help our client to fulfill their needs with our experts.
                </p>
                <img
                  src="/images/shape/shape_179.svg"
                  alt="shape"
                  className="lazy-img d-none d-lg-block mt-40"
                />
              </div>
              {/* End .col-4 */}

              <div className="col-lg-7 ms-auto" data-aos="fade-left">
                <div className="bg-white pe-3 ps-3 pe-lg-5 ps-lg-5 pt-15 pb-15 ms-xxl-4 rounded-3 md-mt-40">
                  <Faq4 />
                  {/* /.accordion-style-two */}
                </div>
              </div>
            </div>
          </div>
          {/* End container-fluid */}

          <img
            src="/images/shape/shape_11.svg"
            alt="shape"
            className="lazy-img shapes shape-one"
          />
          <img
            src="/images/shape/shape_13.svg"
            alt="shape"
            className="lazy-img shapes shape-two"
          />
          <img
            src="/images/shape/shape_10.svg"
            alt="shape"
            className="lazy-img shapes shape-three"
          />
          <img
            src="/images/shape/shape_12.svg"
            alt="shape"
            className="lazy-img shapes shape-four"
          />
        </div>{" "}
        {/* /.bg-wrapper */}
      </div>
      <div className="fancy-feature-fiftyOne position-relative zn2 pt-140 lg-pt-80 pb-140 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-11 m-auto">
              {/* End header title */}

              {/* End .row */}
              <div className="row">
                <div className="col-xxl-7 col-lg-6" data-aos="fade-right">
                  <div className="title-style-five mb-45 md-mb-10">
                    <div
                      className="sc-title-two fst-italic position-relative"
                      style={{ color: "white" }}
                    >
                      Our Services
                    </div>
                    <h2
                      className="main-title fw-500"
                      style={{ color: "white" }}
                    >
                      Our Provided Services.
                    </h2>
                  </div>
                </div>
              </div>

              <div className="row">
                <Features />
              </div>

              {/* End .row */}
            </div>
          </div>
          {/* /.row */}
        </div>
        {/* /.container */}
        <div className="shapes shape-one rounded-circle" />
        <div className="shapes shape-two rounded-circle" />
        <div className="shapes shape-three rounded-circle" />
      </div>

      <div
        className="fancy-short-banner-sixteen mt-130 lg-mt-80 mb-130 lg-mb-80"
        data-aos="fade-up"
      >
        <div className="container">
          <div className="bg-wrapper bg-white pt-65 pb-65 lg-pt-40 lg-pb-40">
            <div className="row">
              <div className="col-xl-10 col-md-11 m-auto">
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="text-wrapper text-center text-lg-start md-pb-30">
                      <div className="sc-title fs-18 pb-10">
                        Have Any Questions?
                      </div>
                      <h2 className="main-title fw-500 text-dark m0">
                        Don’t hesitate to send us message.
                      </h2>
                    </div>
                  </div>
                  {/* End .col-6 */}

                  <div className="col-lg-5 ms-auto text-center text-lg-end">
                    <Link to="/contact" className="btn-twentyOne fw-500 tran3s">
                      Get Started Today!
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* /.bg-wrapper */}
        </div>
      </div>
      {/* /.fancy-feature-fiftyFive */}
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
                  At Afridelivery, We lead the way in eCommerce, logistics, and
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
      {/* /.footer-style-two */}
    </>
  );
};

export default FeaturesV1;

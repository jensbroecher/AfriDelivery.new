import Seo from "@/components/common/Seo";
import FaqAccordion from "@/components/faqs/FaqAccordion";
import DefaultFooter from "@/components/footer/DefaultFooter";
import DefaulHeader from "@/components/header/DefaulHeader";
import { Link } from "react-router-dom";

const Faq = () => {
  return (
    <>
      <Seo pageTitle="Faq's" />
      <DefaulHeader />
      <div className="fancy-feature-fiftyOne position-relative mt-200">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 text-center m-auto" data-aos="fade-up">
              <div className="title-style-five ">
                <div className="sc-title-two fst-italic position-relative d-inline-block">
                  FAQ
                </div>
                <h2
                  className="main-title fw-500 tx-dark"
                  style={{ color: "white" }}
                >
                  Questions &amp; Answers
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fancy-feature-thirtyThree mt-100 lg-mt-80">
        <div className="container">
          <div className="border-bottom pb-100 lg-pb-70">
            <div className="bg-wrapper position-relative" data-aos="fade-up">
              <FaqAccordion />
              <img
                src="/images/shape/shape_133.svg"
                alt="shape"
                className="lazy-img shapes shape-one"
              />
            </div>

            <div className="text-center  mt-80 lg-mt-50" data-aos="fade-up">
              <h3 className="fw-bold tx-dark mb-30" style={{ color: "white" }}>
                Didn’t get your answer?
              </h3>
              <Link to="/contact" className="btn-twentyOne fw-500 tran3s">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
           <DefaultFooter />
    </>
  );
};

export default Faq;

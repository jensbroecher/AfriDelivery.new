import { Link } from "react-router-dom";
import Footer from "./Footer";

const DefaultFooter = () => {
  return (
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
                At Afridelivery, we redefine delivery with speed,
                professionalism, and precision.
              </p>
              <p className="text-white opacity-50 fs-15 m0 d-none d-lg-block">
                {/* © {new Date().getFullYear()} - {new Date().getFullYear() + 1}{" "} */}
                © afriDelivery Inc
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
  );
};

export default DefaultFooter;

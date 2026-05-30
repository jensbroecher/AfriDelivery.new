import Seo from "../../components/common/Seo";
import DefaulHeader from "../../components/header/DefaulHeader";
import DefaultFooter from "../../components/footer/DefaultFooter";
import { Link } from "react-router-dom";

const ServiceV1 = () => {
  const features = [
    { text: "Amazing communication." },
    { text: "Best trending designing experience." },
    { text: "Email & Live chat." },
  ];

  const services = [
    {
      background: "#fffee7",
      title: (
        <>
          Order Food with Ease <br /> From any restaurant, anywhere.
        </>
      ),
      description: "Always open for you",
      icon: "images/icon/restaurant.svg",
      width: "150",
      height: "150",
      delay: "100",
    },
    {
      background: "#FBF1FF",
      title: (
        <>
          Shop Online Instantly <br /> Everything you need, Anywhere.
        </>
      ),
      width: "180",
      height: "140",
      description: "Always open for you.",
      icon: "images/icon/shopping.svg",
      delay: "200",
    },
    {
      background: "#EEFBFA",
      title: (
        <>
          Your Local Market, Online <br /> All Your Needs, All in One Place.{" "}
        </>
      ),
      width: "120",
      height: "120",
      description: "Instant shopping at your fingertips.",
      icon: "images/icon/shopping-cart.svg",
      delay: "300",
    },
    {
      background: "#EEFBFA",
      title: (
        <>
          Swift Deliveries to Your Door <br /> Speedy service, guaranteed.
        </>
      ),
      width: "110",
      height: "110",
      description: "Get your order quickly and safely.",
      icon: "images/icon/truck-deliver.svg",
      delay: "300",
    },
    {
      background: "#EEFBFA",
      title: (
        <>
          Streamline Your Logistic Services Using Our <br /> API{" "}
        </>
      ),
      width: "110",
      height: "110",
      description: "Get your order quickly and safely.",
      icon: "images/icon/api.svg",
      delay: "300",
    },
    // {
    //   background: "#EEFBFA",
    //   title: (
    //     <>
    //       Seamless Last Mile Delivery <br /> Reliable, Fast, and Scalable Last
    //       Mile Logistics.{" "}
    //     </>
    //   ),
    //   width: "110",
    //   height: "110",
    //   description: "Get your order quickly and safely.",
    //   icon: "images/icon/truck-deliver.svg",
    //   delay: "300",
    // },
  ];

  const starRating = Array(5)
    .fill()
    .map((_, index) => (
      <li key={index}>
        <i className="fa-solid fa-star" />
      </li>
    ));

  return (
    <>
      <Seo pageTitle="Our Services" />
      {/* <!-- 
      =============================================
      Theme Default Menu
      ============================================== 	
      --> */}
      <DefaulHeader />
      {/* 
			=============================================
				Feature Section Fifty One
			============================================== 
			*/}
      <div className="fancy-feature-fiftyOne position-relative mt-200">
        <div className="container">
          <div className="row">
            <div className="col-xxl-7 col-lg-6" data-aos="fade-right">
              <div className="title-style-five mb-45 md-mb-10">
                <div className="sc-title-two fst-italic position-relative">
                  Our Services
                </div>
                <h2 className="main-title fw-500 text-white">
                  Our Provided Services.
                </h2>
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="row gx-xxl-5">
            {services.map((service, index) => (
              <div
                className="col-lg-4 col-sm-6"
                data-aos="fade-up"
                data-aos-delay={service.delay}
                key={index}
              >
                <div
                  className="card-style-sixteen tran3s text-left position-relative mt-40 "
                  style={{ paddingLeft: "40px" }}
                >
                  <h4 className="text-white ">{service.title}</h4>
                  <p>{service.description}</p>
                  <img
                    src={service.icon}
                    alt="icon"
                    className={`position-absolute `}
                    height={service.height}
                    width={service.width}
                  />
                  {/* /.card-style-fifteen */}
                  <Link
                    to="/pages-menu/service-details"
                    className="read-more rounded-circle text-start tran3s"
                  >
                    <i className="bi bi-arrow-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          {/* /.row */}
        </div>
        {/* /.container */}
        <img
          src="/images/shape/shape_172.svg"
          alt="icon"
          className="lazy-img shapes shape-two"
        />
      </div>
      {/* /.fancy-feature-fiftyOne */}

      {/* 
			=============================================
				Feature Section Thirty Seven
			============================================== 
			*/}

      {/* /.fancy-feature-thirtySeven */}

      {/*
			=====================================================
				Feedback Section Eleven
			=====================================================
			*/}

      {/* /.feedback-section-eleven */}

      {/* 
			=============================================
				Feature Section Thirty Eight
			============================================== 
			*/}

      {/* /.partner-section-six */}

      {/*
			=====================================================
				Fancy Short Banner Sixteen
			=====================================================
			*/}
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
      {/* /.fancy-short-banner-sixteen */}

      {/* 
        =============================================
        Contact Section One
        ============================================== 
        */}
      {/* <DefaultFooter /> */}
      <DefaultFooter />
    </>
  );
};

export default ServiceV1;

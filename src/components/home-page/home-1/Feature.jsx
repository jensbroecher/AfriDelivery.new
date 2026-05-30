import Footer from "@/components/footer/Footer";
import { Link } from "react-router-dom";

const Feature = () => {
  const features = [
    { text: "Amazing communication." },
    { text: "Best trending designing experience." },
    { text: "Email & Live chat." },
  ];

  const services = [
    {
      background: "#fffee7",
      title: <>Restaurants and Shops</>,
      description:
        "Order food with ease from any restaurant, anytime and anywhere.",
      link: "https://afridelivery.app/",
      icon: "fa-solid fa-utensils",
      width: "150",
      height: "150",
      delay: "100",
    },
    {
      background: "#EEFBFA",
      title: <>Door to Door Logistics </>,
      width: "110",
      height: "110",
      link: "https://afridelivery.app/#courier",

      description:
        "Get your orders delivered quickly and safely straight to your door.",
      icon: "fa-solid fa-truck-fast",
      delay: "300",
    },
    {
      background: "#EEFBFA",
      title: <>International shipping</>,
      link: "https://africourier.com",
      width: "110",
      height: "110",
      description: "Ship your goods around the world with AfriCourier.",
      icon: "fa-solid fa-plane",
      delay: "300",
    },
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
      {/* 
			=============================================
				Feature Section Fifty One
			============================================== 
			*/}
      <div className="container" style={{ backgroundColor: "#f5f5f5", padding: "40px 0" }}>
        <div className="row">
          <div className="col-12 text-center">
            <div className="title-style-five mb-30 lg-mb-20">
              <h2 className="main-title fw-500" style={{ color: "black", fontSize: "38px" }}>
                Our Services
              </h2>
            </div>
          </div>
        </div>
        {/* End .row */}

        <div className="row gx-xxl-5">
          {services.map((service, index) => (
            <div
              className="col-lg-4 col-sm-6"
              key={index}
            >
              <a href={service.link} target="_blank" rel="noopener noreferrer">
                <div
                  className="card-style-sixteen tran3s text-left position-relative mt-40"
                  style={{
                    paddingLeft: "40px",
                    backgroundColor: "white",
                    boxShadow: "0 10px 6px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <h4 className="text-black">{service.title}</h4>
                  <p style={{ color: "black" }}>{service.description}</p>
                  {service.icon.startsWith("fa") ? (
                    <i
                      className={`${service.icon} position-absolute`}
                      style={{
                        fontSize: "80px",
                        left: "20px",
                        bottom: "20px",
                        opacity: 0.1,
                        color: "black",
                      }}
                    />
                  ) : (
                    <img
                      src={service.icon}
                      alt="icon"
                      className={`position-absolute `}
                      height={service.height}
                      width={service.width}
                    />
                  )}
                  <span
                    className="read-more rounded-circle text-start tran3s"
                  >
                    <i className="bi bi-arrow-right" />
                  </span>
                </div>
              </a>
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
    </>
  );
};

export default Feature;

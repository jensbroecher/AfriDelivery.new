import { Link } from "react-router-dom";

const FancyBanner = () => {
  const bannerData = [
    {
      title: "BUSINESSES",
      mainTitle:
        "Tailored Solutions for Business Success.",
      description:
        "Whether you’re a growing e-commerce store, a retailer, or a logistics partner, our solution adapts to your needs, helping you improve customer satisfaction and operational efficiency.",
      buttonLabel: "",
      illustration: "/images/shape/logistics.svg",
      illustrationAlt: "illustration",
      illustrationPosition: "right",
      aos: "fade-right",
    },
    {
      title: "DEVELOPERS",
      mainTitle: "Easy and Quick Integration.",
      description:
        "Integrate our logistics platform into your app or website in no time. With a robust, well-documented API, we empower developers to build seamless delivery experiences.",
      buttonLabel: "Click here to learn more",
      illustration: "/images/media/intergrate.png",
      illustrationAlt: "illustration",
      illustrationPosition: "left",
      aos: "fade-left",
    },
  ];

  return (
    <div className="fancy-feature-twentyFour mt-120 lg-mt-100">
      <div className="container w-100">
        {bannerData.map((data, index) => (
          <div className=" mt-120 lg-mt-100" key={index}>
            <div className="row align-items-center">
              <div
                className={`col-xl-5 col-lg-6 order-lg-${
                  data.illustrationPosition === "left" ? "first" : "last"
                }`}
                data-aos={data.aos}
              >
                <div
                  className=""
                  style={{
                    width: "100%",
                  }}
                >
                  <div className="sc-title text-uppercase">{data.title}</div>
                  <h2 className="main-title text-white fw-bold">
                    {data.mainTitle}
                  </h2>
                </div>
                <p className="fs-20 lh-lg mt-35 lg-mt-20">{data.description}</p>
                {data.buttonLabel !== "" && (
                  <Link
                    to=""
                    className="btn-fifteen fw-500 text-white position-relative d-inline-flex align-items-center"
                  >
                    <span>{data.buttonLabel}</span>
                    <img
                      src="/images/icon/icon_69.svg"
                      alt={data.illustrationAlt}
                      className="ms-2"
                    />
                  </Link>
                )}
              </div>
              <div
                className={`col-xl-7 col-lg-6 col-md-8 m-auto order-lg-${
                  data.illustrationPosition === "left" ? "last" : "first"
                }`}
                data-aos={data.aos}
              >
                <div className="illustration-holder md-mt-60">
                  <img
                    src={data.illustration}
                    alt={data.illustrationAlt}
                    className="lazy-img"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FancyBanner;

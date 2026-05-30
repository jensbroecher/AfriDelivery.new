const accordionItems = [
  {
    id: 1,
    icon: "/images/icon/icon_109.svg",
    title: "Speed and Efficiency",
    content:
      "We understand the importance of time, and that’s why our premium services are designed to get your package to its destination quickly",
  },
  {
    id: 2,
    icon: "/images/icon/icon_108.svg",
    title: "Professional Couriers",
    content:
      "Our experienced and professional couriers are dedicated to providing top-notch service. They handle your deliveries with the utmost care and respect.",
  },
  {
    id: 3,
    icon: "/images/icon/icon_110.svg",
    title: "24/7 Customer Support",
    content:
      "Our customer support team is available around the clock to assist with any questions, track your delivery, or resolve any issues you may face. Your satisfaction is our priority.",
  },
];

const WhyChoose = () => {
  return (
    <div className="accordion accordion-style-five md-mb-70" id="accordionOne">
      {accordionItems.map((item) => (
        <div className="accordion-item" key={item.id}>
          <div className="accordion-header" id={`heading${item.id}`}>
            <button
              className={`accordion-button ${item.id === 2 ? "" : "collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse${item.id}`}
              aria-expanded={item.id === 2 ? "true" : "false"}
              aria-controls={`collapse${item.id}`}
            >
              <img src={item.icon} alt="" className="me-3" /> {item.title}
            </button>
          </div>
          <div
            id={`collapse${item.id}`}
            className={`accordion-collapse collapse${
              item.id === 2 ? " show" : ""
            }`}
            aria-labelledby={`heading${item.id}`}
            data-bs-parent="#accordionOne"
          >
            <div className="accordion-body">
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WhyChoose;

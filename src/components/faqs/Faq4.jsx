import React from "react";

const faqData = [
  {
    id: 1,
    question: "Seamless Integration",
    answer:
      "Our API connects directly to your platform for smooth order processing.",
  },
  {
    id: 2,
    question: "Real-Time Tracking",
    answer:
      "Keep your customers informed with live updates on their deliveries.",
  },
  {
    id: 3,
    question: "Reliable Service",
    answer: "We handle the last mile so you can focus on growing your business",
  },
  {
    id: 4,
    question: "Insightful Reporting",
    answer: "Make informed decisions with detailed delivery analytics and reports.",
  },
  // Add more FAQ items as needed
];

const Faq4 = () => {
  return (
    <div className="accordion accordion-style-one" id="accordionOne">
      {faqData.map((faq) => (
        <div className="accordion-item" key={faq.id}>
          <div className="accordion-header" id={`heading${faq.id}`}>
            <button
              className={`accordion-button  ${faq.id === 1 ? "" : "collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse${faq.id}`}
              aria-expanded={faq.id === 1 ? "true" : "false"}
              aria-controls={`collapse${faq.id}`}
              style={{
                color:"black"
              }}
            >
              {faq.question}
            </button>
          </div>
          <div
            id={`collapse${faq.id}`}
            className={`accordion-collapse collapse ${
              faq.id === 1 ? "show" : ""
            }`}
            aria-labelledby={`heading${faq.id}`}
            data-bs-parent="#accordionOne"
          >
            <div className="accordion-body">
              <p>{faq.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Faq4;

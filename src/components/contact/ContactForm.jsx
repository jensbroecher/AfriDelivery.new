import React, { useState } from "react";

const ContactForm = () => {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: "service_12vw627",
            template_id: "template_4n738yd",
            user_id: "sb9_adIb3gg49CbNP",
            template_params: {
              message: `From: ${formData.get("email")}\n\n${formData.get("message")}`,
              user_name: formData.get("name"),
              user_email: formData.get("email"),
              reply_to: formData.get("email"),
            },
          }),
        }
      );

      if (response.status !== 200) {
        throw new Error("Failed to send email");
      }
      setFormStatus("Message sent successfully!");
    } catch (error) {
      setFormStatus(`Failed to send message: ${error.message}`);
    }
  };

  return (
    <div className="contact-form-container" data-aos="fade-up">
      <style>{`
        .contact-form-container {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 30px;
          padding: 50px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.2);
          max-width: 800px;
          margin: 0 auto;
        }

        .input-group-meta {
          position: relative;
          margin-bottom: 30px;
        }

        .input-group-meta input, 
        .input-group-meta textarea {
          width: 100%;
          background: rgba(0, 0, 0, 0.03) !important;
          border: 1px solid rgba(0, 0, 0, 0.1) !important;
          border-radius: 12px !important;
          padding: 15px 20px !important;
          color: #212529 !important;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .input-group-meta input:focus, 
        .input-group-meta textarea:focus {
          background: white !important;
          border-color: #FF6B6B !important;
          box-shadow: 0 0 15px rgba(255, 107, 107, 0.15);
          outline: none;
        }

        .input-group-meta label {
          display: block;
          color: #495057;
          margin-bottom: 10px;
          font-weight: 500;
          font-size: 14px;
          letter-spacing: 1px;
        }

        .submit-btn {
          width: auto;
          min-width: 220px;
          display: block;
          margin: 0 0 0 auto;
          background: linear-gradient(135deg, #d64545 0%, #b33636 100%);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 14px 30px;
          font-size: 16px;
          font-weight: 600;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 20px rgba(179, 54, 54, 0.2);
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(255, 107, 107, 0.4);
          filter: brightness(1.1);
        }

        .submit-btn:active {
          transform: translateY(0);
        }

        .alert {
          border-radius: 12px;
          padding: 15px 20px;
          margin-bottom: 30px;
          font-weight: 500;
          text-align: center;
        }

        .alert-success {
          background: rgba(78, 205, 196, 0.1);
          border: 1px solid rgba(78, 205, 196, 0.3);
          color: #2d7a73;
        }

        .alert-error {
          background: rgba(255, 107, 107, 0.1);
          border: 1px solid rgba(255, 107, 107, 0.3);
          color: #c93a3a;
        }

        @media (max-width: 767px) {
          .contact-form-container {
            padding: 30px 20px;
          }
        }
      `}</style>

      <form onSubmit={handleSubmit}>
        {formStatus && (
          <div
            className={`alert ${formStatus.includes("Failed") ? "alert-error" : "alert-success"
              }`}
          >
            {formStatus === "Message sent successfully!" ? (
              <div className="d-flex align-items-center justify-content-center">
                <i className="bi bi-check-circle-fill me-2"></i>
                {formStatus}
              </div>
            ) : (
              formStatus
            )}
          </div>
        )}

        <div className="row">
          <div className="col-md-6">
            <div className="input-group-meta">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                required
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="input-group-meta">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                required
              />
            </div>
          </div>

          <div className="col-12">
            <div className="input-group-meta">
              <label>Your Message</label>
              <textarea
                name="message"
                required
                style={{ minHeight: "150px" }}
              />
            </div>
          </div>

          <div className="col-12">
            <button type="submit" className="submit-btn tran3s">
              Send Message
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;

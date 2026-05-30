import React from "react";
import { Link } from "react-router-dom";
import logo from "../../../../public/images/logo/logo_08.svg";

const Hero1 = () => {
  const scroll = (id) => {
    const scrollTO = document.getElementById(id);
    if (scrollTO) {
      scrollTO.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      console.error(`Element with id "${id}" not found.`);
    }
  };

  return (
    <div
      className="hero-banner-ten position-relative zn2"
      style={{ height: "100vh", overflow: "hidden" }}
    >
      <div className="pt-5 pt-md-6 text-white h-100">
        <video
          autoPlay
          muted
          playsInline
          loop
          id="myVideo"
          className="w-100 h-100"
          style={{ objectFit: "cover" }}
        >
          <source
            src="https://res.cloudinary.com/dqew5naa7/video/upload/v1734588797/hero-video_rl3nwx.webm"
            type="video/webm"
          />
          Your browser does not support HTML5 video.
        </video>
        <div
          className="d-flex flex-column justify-content-center align-items-center gap-3 position-absolute top-50 start-50 translate-middle w-100"
          style={{ zIndex: 2 }}
        >
          <div className="position-relative text-center glassy-text-container">
            {/* Hidden text for accessibility */}
            <h1 className="sr-only">Premier Ecommerce and Logistics</h1>
            
            {/* Glassy text effect */}
             <div 
               className="glassy-text"
               style={{
                 lineHeight: "1.3",
                 color: "white",
                 display: "inline-block",
                 textShadow: "0 4px 15px rgba(0, 0, 0, 0.25)"
               }}
             >
               <span style={{
                 fontFamily: "'Playfair Display', serif",
                 fontStyle: "italic",
                 fontWeight: "400",
                 fontSize: "4.2rem",
                 letterSpacing: "1px",
                 display: "block"
               }}>Premier</span>
               <span style={{
                 fontFamily: "'Outfit', sans-serif",
                 fontWeight: "300",
                 fontSize: "2.2rem",
                 letterSpacing: "6px",
                 textTransform: "uppercase",
                 display: "block",
                 marginTop: "5px",
                 color: "rgba(255, 255, 255, 0.95)"
               }}>Ecommerce & Logistics</span>
             </div>
            
            {/* Fallback for browsers without backdrop-filter support */}
            <div 
              className="fallback-text text-white text-center"
              style={{
                lineHeight: "1.3",
                position: "absolute",
                top: "0",
                left: "50%",
                transform: "translateX(-50%)",
                opacity: "0",
                pointerEvents: "none",
                textShadow: "0 4px 15px rgba(0, 0, 0, 0.25)"
              }}
            >
               <span style={{
                 fontFamily: "'Playfair Display', serif",
                 fontStyle: "italic",
                 fontWeight: "400",
                 fontSize: "4.2rem",
                 letterSpacing: "1px",
                 display: "block"
               }}>Premier</span>
               <span style={{
                 fontFamily: "'Outfit', sans-serif",
                 fontWeight: "300",
                 fontSize: "2.2rem",
                 letterSpacing: "6px",
                 textTransform: "uppercase",
                 display: "block",
                 marginTop: "5px",
                 color: "rgba(255, 255, 255, 0.95)"
               }}>Ecommerce & Logistics</span>
            </div>
          </div>
          
          <style>{`
            @supports not (backdrop-filter: blur(4px)) {
              .glassy-text {
                display: none !important;
              }
              .fallback-text {
                opacity: 1 !important;
                position: relative !important;
                transform: none !important;
              }
            }
          `}</style>
          <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
            <Link to="/partner">
              <p
                className="btn-twentyOne fw-200 tran3s mt-20 cursor-pointer user-select-none"
                style={{
                  padding: "15px 25px",
                  width: "200px",
                  textAlign: "center",
                  fontSize: "18px",
                  fontWeight: "400",
                  color: "rgba(255, 255, 255, 0.9)",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "16px",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.2)";
                  e.target.style.backdropFilter = "blur(15px)";
                  e.target.style.WebkitBackdropFilter = "blur(15px)";
                  e.target.style.boxShadow = "0 0 20px rgba(255, 255, 255, 0.6), 0 0 40px rgba(255, 255, 255, 0.4)";
                  e.target.style.border = "1px solid rgba(255, 255, 255, 0.8)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                  e.target.style.backdropFilter = "blur(10px)";
                  e.target.style.WebkitBackdropFilter = "blur(10px)";
                  e.target.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)";
                  e.target.style.border = "1px solid rgba(255, 255, 255, 0.2)";
                }}
              >
                Partner with us
              </p>
            </Link>
            <a href="https://lastmile.afridelivery.com" target="_blank" rel="noopener noreferrer">
              <p
                className="btn-twentyOne fw-200 tran3s mt-20 cursor-pointer user-select-none"
                style={{
                  padding: "15px 25px",
                  width: "200px",
                  textAlign: "center",
                  fontSize: "18px",
                  fontWeight: "400",
                  color: "rgba(255, 255, 255, 0.9)",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "16px",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.2)";
                  e.target.style.backdropFilter = "blur(15px)";
                  e.target.style.WebkitBackdropFilter = "blur(15px)";
                  e.target.style.boxShadow = "0 0 20px rgba(255, 255, 255, 0.6), 0 0 40px rgba(255, 255, 255, 0.4)";
                  e.target.style.border = "1px solid rgba(255, 255, 255, 0.8)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                  e.target.style.backdropFilter = "blur(10px)";
                  e.target.style.WebkitBackdropFilter = "blur(10px)";
                  e.target.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)";
                  e.target.style.border = "1px solid rgba(255, 255, 255, 0.2)";
                }}
              >
                Last Mile
              </p>
            </a>
            <a href="https://afridelivery.app/">
              <p
                className="btn-twentyOne fw-200 tran3s mt-20 cursor-pointer user-select-none"
                style={{
                  padding: "15px 25px",
                  width: "200px",
                  textAlign: "center",
                  fontSize: "18px",
                  fontWeight: "400",
                  color: "rgba(255, 255, 255, 0.9)",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "16px",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.2)";
                  e.target.style.backdropFilter = "blur(15px)";
                  e.target.style.WebkitBackdropFilter = "blur(15px)";
                  e.target.style.boxShadow = "0 0 20px rgba(255, 255, 255, 0.6), 0 0 40px rgba(255, 255, 255, 0.4)";
                  e.target.style.border = "1px solid rgba(255, 255, 255, 0.8)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                  e.target.style.backdropFilter = "blur(10px)";
                  e.target.style.WebkitBackdropFilter = "blur(10px)";
                  e.target.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)";
                  e.target.style.border = "1px solid rgba(255, 255, 255, 0.2)";
                }}
              >
                Order now
              </p>
            </a>
          </div>{" "}
        </div>

        <div
          className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-50"
          style={{ zIndex: 1 }}
        ></div>
      </div>{" "}
    </div>
  );
};

export default Hero1;

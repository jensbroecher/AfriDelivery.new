import { useEffect, useState } from "react";
import MainMenu from "./MainMenu";
import { Link } from "react-router-dom";
import PortfolioMenu from "./PortfolioMenu";
import logo from '../../../public/images/logo/logo_08.svg'

const DefaulHeader = () => {
  const [navbar, setNavbar] = useState(false);

  const changeBackground = () => {
    if (window.scrollY >= 10) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    return () => {
      window.removeEventListener("scroll", changeBackground);
    };
  }, []);

  return (
    <header
      className={`theme-main-menu theme-menu-eight border-bottom
        }`}
      style={{
          background: navbar ? "rgba(0, 0, 0, 0.7)" : "rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(15px)",
          WebkitBackdropFilter: "blur(15px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          position: "fixed",
          top: "0",
          left: "0",
          right: "0",
          zIndex: "1000",
          transition: "all 0.3s ease",
          padding: "5px 0",
          minHeight: "50px"
        }}
    >
      <div className="inner-content position-relative">
        <div className="d-flex align-items-center justify-content-between">
          <div className="logo order-lg-0">
            <Link to="/" className="d-block" style={{ marginLeft: "20px" }}>
            {/* desktop */}
              {/* <p className="text-lg tx-dark hero-heading fw-bold"></p> */}
              <img 
                src={logo} 
                alt="logo" 
                width={200} 
                height={60} 
                style={{ 
                  scale: '1',
                  filter: "brightness(1.2) contrast(1.1)",
                  transition: "all 0.3s ease"
                }}/>
            </Link>
          </div>
          {/* <PortfolioMenu /> */}
          <div className="right-widget ms-auto d-flex align-items-center order-lg-2">
          </div>{" "}
          {/* /.right-widget */}
          {/* <MainMenu /> */}
          <PortfolioMenu />
        </div>
      </div>
      {/* /.inner-content */}
    </header>
  );
};

export default DefaulHeader;

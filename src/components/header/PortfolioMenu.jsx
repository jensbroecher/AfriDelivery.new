import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../../../public/images/logo/logo_08.svg";

const navItems = [
  { title: "Services", href: "/#our-services" },
  // { title: "Portfolio", href: "#s3" },
  { title: "API", href: "/api" },
  { title: "Partner with us", href: "/partner" },
  { title: "Last Mile", href: "https://lastmile.afridelivery.com" },
  { title: "FAQ", href: "/faq" },
  { title: "Contact", href: "/contact" },
];

const PortfolioMenu = () => {
  const [activeLink, setActiveLink] = useState(0);

  const handleLinkClick = (index) => {
    setActiveLink(index);
  };

  return (
    <nav className="navbar navbar-expand-lg order-lg-2">
      <button
        className="navbar-toggler d-block d-lg-none"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#one-page-nav"
        aria-controls="one-page-nav"
        aria-expanded="false"
        aria-label="Toggle navigation"
        style={{
          background: "transparent",
          border: "none",
          padding: "10px"
        }}
      >
        <span />
      </button>
      <div 
        className="collapse navbar-collapse" 
        id="one-page-nav"
        style={{}}
      >
        <style>
          {`
            @media (max-width: 991px) {
              #one-page-nav {
                background: rgba(0, 0, 0, 0.9) !important;
                padding: 20px !important;
              }
              #one-page-nav .navbar-nav {
                text-align: center !important;
              }
            }
          `}
        </style>
        <ul className="navbar-nav">
          <li className="d-block d-lg-none">
            <div className="logo">
              <Link to="/" className="d-block">
                <img src={logo} alt="AfriDelivery logo" />
              </Link>
            </div>
          </li>

          {navItems.map((navItem, i) => (
            <li key={i} className="nav-item">
              <a
                className={`nav-link text-lg-dark text-sm-white ${
                  activeLink === i ? "active" : ""
                }`}
                href={navItem.href}
                onClick={() => handleLinkClick(i)}
                style={{
                  color: "white",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  fontSize: "1rem",
                  padding: "8px 0"
                }}
              >
                {navItem.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default PortfolioMenu;

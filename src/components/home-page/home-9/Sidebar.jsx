import { Link } from "react-router-dom";
import { navItems } from "../../../data/menu";

const Sidebar = () => {
  const socialIcons = [
    { icon: "fab fa-facebook-f", url: "#" },
    { icon: "fab fa-twitter", url: "#" },
    { icon: "fab fa-linkedin-in", url: "#" },
  ];

  return (
    <div
      className="offcanvas offcanvas-end sidebar-nav d-flex flex-column"
      tabIndex={-1}
      id="offcanvasRight"
      style={{
        background: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(15px)",
        WebkitBackdropFilter: "blur(15px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
      }}
    >
      <div className="offcanvas-header">
        <button
          type="button"
          className="close-btn tran3s"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
          style={{
            color: "white",
            background: "transparent",
            border: "none",
            fontSize: "24px",
            marginLeft: "auto"
          }}
        >
          <i className="bi bi-x-lg" />
        </button>
      </div>
      {/* End header */}

      <div className="sidebar-nav-item">
        <ul className="style-none">
          {navItems.map((item, index) => (
            <li className="nav-item" key={index}>
              {item.submenuItems ? (
                <>
                  <a
                    className="dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    data-bs-auto-close="outside"
                    style={{
                      color: "white",
                      textDecoration: "none",
                      padding: "10px 0",
                      display: "block",
                      textShadow: "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)",
                      transition: "all 0.3s ease"
                    }}
                  >
                    {item.label}
                  </a>
                  <ul className="dropdown-menu" style={{
                    background: "rgba(0, 0, 0, 0.9)",
                    border: "1px solid rgba(255, 255, 255, 0.1)"
                  }}>
                    {item.submenuItems.map((subitem, index) => (
                      <li key={index}>
                        <Link to={subitem.link} className="dropdown-item" style={{
                          color: "white",
                          textDecoration: "none",
                          textShadow: "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)",
                          transition: "all 0.3s ease"
                        }}>
                          <span>{subitem.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <a href={item.link} style={{
                  color: "white",
                  textDecoration: "none",
                  padding: "10px 0",
                  display: "block",
                  textShadow: "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)",
                  transition: "all 0.3s ease"
                }}>{item.title}</a>
              )}
            </li>
          ))}
        </ul>
      </div>
      {/* End .sidebar-nav-item */}

      <ul className="d-flex social-icon style-none mt-auto">
        {socialIcons.map((item, index) => (
          <li key={index}>
            <a href={item.url} style={{
              color: "white",
              fontSize: "18px",
              margin: "0 10px",
              textShadow: "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)",
              transition: "all 0.3s ease"
            }}>
              <i className={item.icon} />
            </a>
          </li>
        ))}
      </ul>

      <p className="pt-10 fs-15" style={{
        color: "rgba(255, 255, 255, 0.7)",
        fontSize: "14px"
      }}>
        Copyright © {new Date().getFullYear()}{" "}
        <a
          style={{ color: "rgba(255, 255, 255, 0.8)" }}
          href="https://themeforest.net/user/elite-themes24"
          target="_blank"
          rel="noopener noreferrer"
        >
          elite-themes24
        </a>{" "}
        inc.
      </p>
    </div>
  );
};

export default Sidebar;

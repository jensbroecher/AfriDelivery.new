import { Link } from "react-router-dom";
import LoginForm from "../common/LoginForm";
import Seo from "../common/Seo";

const LogIn = () => {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <Seo pageTitle="Login" />
      {/* 
        =============================================
        Theme Main Menu
        ============================================== 
        */}
      <header
        className="theme-main-menu sticky-menu theme-menu-eight"
        style={{
          backgroundColor: "#2a2a2a",
        }}
      >
        <div className="inner-content position-relative">
          <div className="d-flex align-items-center justify-content-between">
            <div className="logo order-lg-0">
              <Link to="/" className="d-block">
                <img
                  src="/images/logo/logo_08.svg"
                  alt=""
                  width={95}
                  height={50}
                />
              </Link>
            </div>
          </div>
        </div>
        {/* /.inner-content */}
      </header>
      {/* /.theme-main-menu */}

      {/* 
        =============================================
        User Data Page
        ============================================== 
        */}
      <div
        className="user-data-section d-flex align-items-center justify-content-center flex-column position-relative"
        style={{
          backgroundColor: "#2a2a2a",
          boxShadow:"initial"
        }}
      >
        <div className="form-wrapper position-relative m-auto">
          <div className="text-center">
            <h2 className="tx-dark mb-30 lg-mb-10">Login</h2>
            <p className="fs-20 tx-dark">
              Still don&lsquo;t have an account?{" "}
              <Link to="/signup">Sign up</Link>
            </p>
          </div>
          <LoginForm />
        </div>
        {/* End form-wrapper */}
      </div>
    </>
  );
};

export default LogIn;

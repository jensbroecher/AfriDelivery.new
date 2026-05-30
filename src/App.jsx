import Aos from "aos";
import { useEffect } from "react";
import "aos/dist/aos.css";
import "./styles/index.scss";
import ScrollToTop from "./components/common/ScrollTop";
import "bootstrap/dist/js/bootstrap";
import { Route, Routes } from "react-router-dom";
import Insurance from "./pages/home/insurance";
import ServiceV1 from "./pages/pages-menu/service-v1";
import FeaturesV1 from "./pages/pages-menu/features-v1";
import Faq from "./pages/pages-menu/faq";
import NotFound from "./pages/404";
import ContactV1 from "./pages/contact/contact-v1";
import ScrollTopBehaviour from "./components/common/ScrollTopBehavier";
import LogIn from "./components/auth/login";
import PartnerWithUs from "./pages/partner";

function App() {
  useEffect(() => {
    Aos.init({
      duration: 1200,
      offset: 120,
    });
  }, []);

  return (
    <div className="main-page-wrapper">
      <Routes>
        <Route path="/">
          <Route index element={<Insurance />} />
          <Route path="/our-services" element={<ServiceV1 />} />
          <Route path="/api" element={<FeaturesV1 />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/contact" element={<ContactV1 />} />
          <Route path="/partner" element={<PartnerWithUs />} />
        </Route>
      </Routes>
      <ScrollTopBehaviour />

      <ScrollToTop />
    </div>
  );
}

export default App;

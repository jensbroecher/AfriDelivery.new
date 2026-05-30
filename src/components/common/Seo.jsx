import { Helmet, HelmetProvider } from "react-helmet-async";
const Seo = ({ pageTitle }) => (
  <HelmetProvider>
    <Helmet>
      <title>
        {pageTitle &&
          `${pageTitle} - AfriDelivery`}
      </title>
    </Helmet>
  </HelmetProvider>
);

export default Seo;

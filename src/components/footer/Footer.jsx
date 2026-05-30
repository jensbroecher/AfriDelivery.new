const Footer = () => {
  const socialIcons = [
    {
      iconClass: "fab fa-facebook-f",
      link: "https://web.facebook.com/afrideliveryzambia",
    },
    {
      iconClass: "fab fa-instagram",
      link: "https://www.instagram.com/afridelivery_zambia",
    },
    {
      iconClass: "fab fa-linkedin-in",
      link: "https://zm.linkedin.com/company/afridelivery",
    },
  ];

  return (
    <>
      <div className="col-xl-3 col-lg-4 col-md-5 mb-30">
        <h5 className="footer-title text-white fw-500">Address</h5>
        <a
          href="https://maps.app.goo.gl/efMs7a4P1Dv8ZRSQ7"
          rel="noopener noreferrer"
          target="_blank"
          className="text-white hover:underline"
          style={{ cursor: "pointer" }}
        >
          <p className="text-white opacity-75 mb-35">
            Alick Nkhata Rd, Lusaka, Zambia
          </p>
        </a>
        <ul className="d-flex social-icon style-none">
          {socialIcons.map((icon, index) => (
            <li key={index}>
              <a href={icon.link} target="_blank" rel="noopener noreferrer">
                <i className={icon.iconClass} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Footer;

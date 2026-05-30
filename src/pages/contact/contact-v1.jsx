import Seo from "../../components/common/Seo";
import ContactForm from "../../components/contact/ContactForm";
import DefaultFooter from "../../components/footer/DefaultFooter";
import DefaulHeader from "../../components/header/DefaulHeader";

const ContactV1 = () => {
  return (
    <>
      <Seo pageTitle="Contact" />
      <DefaulHeader />
      <div 
        className="contact-section-one"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("/images/team.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          padding: '150px 0 100px'
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-11 m-auto">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
      <DefaultFooter />
    </>
  );
};

export default ContactV1;

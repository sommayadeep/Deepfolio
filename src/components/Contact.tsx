import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const EMAIL = "sommayadeepsaha@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const PHONE_DISPLAY = "+91 6909790275";
const PHONE_LINK = "tel:+916909790275";

const Contact = () => {
  return (
    <section className="contact-section section-container" id="contact" aria-labelledby="contact-title">
      <div className="contact-container">
        <h2 id="contact-title">Contact</h2>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href={GMAIL_COMPOSE}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                {EMAIL}
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href={PHONE_LINK} data-cursor="disable">
                {PHONE_DISPLAY}
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech CSE (AI/ML), SRM University AP</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/sommayadeep"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/sommayadeep-saha/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href={PHONE_LINK}
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Phone <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <p className="contact-credit">
              Designed and Developed <br /> by <span>Sommayadeep Saha</span>
            </p>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;

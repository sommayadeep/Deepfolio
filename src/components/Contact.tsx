import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const EMAIL = "sommayadeepsaha@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const PHONE_DISPLAY = "+91 6909790275";
const PHONE_LINK = "tel:+916909790275";

const Contact = () => {
  return (
    <section
      className="contact-section section-container"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <h2 id="contact-title">Contact</h2>
        <div className="contact-flex">
          <div className="contact-box">
            <h3>Email</h3>
            <p>
              <a
                href={GMAIL_COMPOSE}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                aria-label="Email Sommayadeep Saha"
                title="Email Sommayadeep Saha"
              >
                {EMAIL}
              </a>
            </p>
            <h3>Phone</h3>
            <p>
              <a href={PHONE_LINK} data-cursor="disable" aria-label="Call Sommayadeep Saha" title="Call Sommayadeep Saha">
                {PHONE_DISPLAY}
              </a>
            </p>
            <h3>Education</h3>
            <p>B.Tech CSE (AI/ML), SRM University AP</p>
          </div>
          <div className="contact-box">
            <h3>Social</h3>
            <a
              href="https://github.com/sommayadeep"
              target="_blank"
              rel="me noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
              aria-label="Sommayadeep Saha on GitHub"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/sommayadeep-saha/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
              aria-label="Sommayadeep Saha on LinkedIn"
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
            <p className="contact-copyright">
              <MdCopyright /> 2027
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

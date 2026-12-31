import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother | undefined;

const EMAIL = "sommayadeepsaha@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

const Navbar = () => {
  useEffect(() => {
    if (window.innerWidth <= 1024) return;

    const smootherInstance = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 0.9,
      speed: 0.9,
      effects: false,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother = smootherInstance;
    smootherInstance.scrollTop(0);
    smootherInstance.paused(true);

    const links = Array.from(document.querySelectorAll(".header ul a"));
    const onLinkClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        smootherInstance.scrollTo(section, true, "top top");
      }
    };

    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", onLinkClick);
    });

    const onResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", onResize);

    return () => {
      links.forEach((elem) => {
        const element = elem as HTMLAnchorElement;
        element.removeEventListener("click", onLinkClick);
      });
      window.removeEventListener("resize", onResize);
      smootherInstance.kill();
    };
  }, []);
  return (
    <>
      <a href="#about" className="skip-to-content">
        Skip to content
      </a>
      <nav className="header" aria-label="Primary navigation">
        <a href="/#" className="navbar-title" aria-label="Sommayadeep Saha Home" data-cursor="disable">          SS
        </a>
        <a
          href={GMAIL_COMPOSE}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-connect"
          aria-label="Email Sommayadeep Saha"
          data-cursor="disable"
        >
          {EMAIL}
        </a>
        <ul aria-label="Primary navigation">
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </nav>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;

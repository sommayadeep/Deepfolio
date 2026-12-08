import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <section className="landing-section" id="landingDiv" aria-labelledby="landing-title">
        <div className="landing-container">
          <div className="landing-intro">
            <h1 id="landing-title">Hi, I&apos;m Sommayadeep Saha</h1>
          </div>
          <div className="landing-info">
            <p className="landing-role">AI/ML Engineer &amp; Full Stack Developer</p>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Computer Science</div>
              <div className="landing-h2-2">Student</div>
            </h2>
            <h2>
              <div className="landing-h2-info">AI/ML</div>
              <div className="landing-h2-info-1">Full-Stack</div>
            </h2>
          </div>
        </div>
        {children}
      </section>
    </>
  );
};

export default Landing;

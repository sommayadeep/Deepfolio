import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv" aria-label="Introduction">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1 aria-label="Sommayadeep Saha">
              Sommayadeep
              <br />
              <span>Saha</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Sommayadeep Saha</h3>
            <h3 className="landing-role">AI/ML Engineer &amp; Full-Stack Developer</h3>
            <h2 className="landing-info-h2" aria-hidden="true">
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
      </div>
    </>
  );
};

export default Landing;

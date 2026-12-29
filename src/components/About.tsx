import "./styles/About.css";

const About = () => {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-me" itemScope itemType="https://schema.org/Person">
        <h2 className="title" id="about-title">About Sommayadeep Saha</h2>
        <p className="para">
          I’m Sommayadeep Saha (sommayadeep), an AI/ML Engineer and Full-Stack Developer pursuing a B.Tech in Computer Science and Engineering (AI &amp; ML) at SRM University AP.
        </p>
        <p className="para">
          My interests lie in Artificial Intelligence, Machine Learning, and Software Engineering. I work with Python, TypeScript, JavaScript, React, and Node.js to build intelligent applications and practical software solutions such as Arthashastra-AI, CodeInsight-AI, Ember-PLATE, CertiTrust, and SugarShield.
        </p>
      </div>
    </section>
  );
};

export default About;

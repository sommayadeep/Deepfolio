import "./styles/Career.css";

const Career = () => {
  return (
    <section className="career-section section-container" aria-labelledby="career-title">
      <div className="career-container">
        <h2 id="career-title">
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>B.Tech CSE (AI/ML)</h3>
                <p className="career-subtitle">SRM University AP</p>
              </div>
              <p className="career-date">2024 — Present</p>
            </div>
            <p>
              Specializing in AI/ML with a CGPA of 8.7. Focused on DSA, OOP, DBMS,
              Operating Systems, and applied machine learning. Building projects
              that combine research-backed models with production-ready code.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>Developer</h3>
                <p className="career-subtitle">Trilingo • AlgoViz • Student Management System</p>
              </div>
              <p className="career-date">2024</p>
            </div>
            <p>
              Shipped a voice-enabled translator (Trilingo), an interactive DSA
              visualizer (AlgoViz), and a role-based student management system.
              Focused on JavaScript, real-time UI, and secure CRUD flows with auth.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>Full-Stack Engineer</h3>
                <p className="career-subtitle">SugarShield • MahendraChandra &amp; Sons</p>
              </div>
              <p className="career-date">2025</p>
            </div>
            <p>
              Delivered production web experiences focused on performance and
              reliability for health risk (SugarShield) and client-facing
              operations (MahendraChandra & Sons) using React and Node.js.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>AI Engineer</h3>
                <p className="career-subtitle">Arthashastra-AI • CodeInsight-AI • Turbofan RUL</p>
              </div>
              <p className="career-date">2026</p>
            </section>
            <p>
              Built AI copilots and predictive models spanning underwriting,
              code review, and remaining useful life estimation. Combined Python,
              LLMs, and web delivery to turn unstructured inputs into actionable
              insights with clear signals and dashboards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

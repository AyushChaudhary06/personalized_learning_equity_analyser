import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">AI + Equity Analytics</span>
        <h1>Build personalized learning paths while tracking fairness across student groups.</h1>
        <p>
          This full-stack platform combines machine learning recommendations, student performance tracking, and
          fairness analytics in one responsive dashboard for students and educators.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" to="/register">
            Start analyzing
          </Link>
          <Link className="secondary-button" to="/login">
            Sign in
          </Link>
        </div>
      </div>
      <div className="hero-panel card">
        <div className="hero-metric">
          <span>Recommendation engine</span>
          <strong>Decision Tree ML</strong>
        </div>
        <div className="hero-metric">
          <span>Fairness metric</span>
          <strong>Equity Score 0-100</strong>
        </div>
        <div className="hero-metric">
          <span>Admin insight</span>
          <strong>Parity + disparate impact</strong>
        </div>
      </div>
    </section>
  );
}

export default HomePage;

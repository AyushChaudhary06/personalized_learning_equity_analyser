function EquityScoreCard({ analysis }) {
  if (!analysis) {
    return <div className="card empty-state">No equity data available yet.</div>;
  }

  const tone =
    analysis.equity_score >= 85 ? "equity-good" : analysis.equity_score >= 65 ? "equity-fair" : "equity-risk";

  return (
    <div className={`card equity-score-card ${tone}`}>
      <span className="eyebrow">Equity Score</span>
      <h2>{analysis.equity_score}</h2>
      <p>
        Performance parity gap: <strong>{analysis.performance_parity}</strong> points
      </p>
      <p>
        Disparate impact ratio: <strong>{analysis.disparate_impact_ratio}</strong>
      </p>
      <p>
        Performance variance: <strong>{analysis.performance_variance}</strong>
      </p>
    </div>
  );
}

export default EquityScoreCard;

function RecommendationCard({ student }) {
  if (!student) {
    return (
      <div className="card recommendation-card empty-state">
        Add a student profile to see the AI recommendation and suggested learning pathway.
      </div>
    );
  }

  const { recommendations } = student;

  return (
    <div className="card recommendation-card">
      <div className="section-heading">
        <h2>AI Recommendation</h2>
        <p>
          {student.name} is currently averaging <strong>{student.average_score}%</strong> with a{" "}
          <strong>{recommendations.content_level}</strong> learning plan.
        </p>
      </div>

      <div className="metric-strip">
        <div>
          <span className="metric-label">Suggested Hours</span>
          <strong>{recommendations.suggested_study_hours} hrs/day</strong>
        </div>
        <div>
          <span className="metric-label">Confidence</span>
          <strong>{Math.round(recommendations.confidence * 100)}%</strong>
        </div>
        <div>
          <span className="metric-label">Group</span>
          <strong>{student.background_group}</strong>
        </div>
      </div>

      <div className="topic-list">
        {recommendations.topics.map((topic) => (
          <span key={topic} className="topic-pill">
            {topic}
          </span>
        ))}
      </div>

      <p className="rationale">{recommendations.rationale}</p>
    </div>
  );
}

export default RecommendationCard;

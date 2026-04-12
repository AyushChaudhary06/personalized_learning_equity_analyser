import { useEffect, useState } from "react";

import api from "../api/client";
import AnalyticsCharts from "../components/AnalyticsCharts";
import EquityScoreCard from "../components/EquityScoreCard";

function AdminDashboardPage() {
  const [students, setStudents] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [{ data: studentData }, { data: analysisData }] = await Promise.all([
          api.get("/students"),
          api.get("/equity-analysis"),
        ]);
        setStudents(studentData);
        setAnalysis(analysisData);
      } catch (err) {
        setError(err.response?.data?.detail || "Could not load analytics.");
      }
    };

    loadDashboard();
  }, []);

  return (
    <section className="admin-dashboard">
      {error && <div className="form-error">{error}</div>}
      <div className="dashboard-top">
        <EquityScoreCard analysis={analysis} />
        <div className="card table-card">
          <div className="section-heading">
            <h2>Student Overview</h2>
            <p>Monitor learner inputs, recommendation levels, and average scores.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Group</th>
                  <th>Avg Score</th>
                  <th>Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.background_group}</td>
                    <td>{student.average_score}</td>
                    <td>{student.recommendations.content_level}</td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty-row">
                      Add a few student profiles to populate the equity dashboard.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <AnalyticsCharts analysis={analysis} />
    </section>
  );
}

export default AdminDashboardPage;

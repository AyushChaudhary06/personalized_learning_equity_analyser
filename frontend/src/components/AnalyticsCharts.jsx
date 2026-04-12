import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function AnalyticsCharts({ analysis }) {
  if (!analysis) {
    return null;
  }

  const performanceData = analysis.group_performance.map((item) => ({
    group: item.group,
    average: item.average_performance,
  }));

  const pieColors = ["#d97b29", "#2f6b5f", "#b43f3f"];
  const distributionTotals = analysis.recommendation_distribution.reduce(
    (accumulator, group) => ({
      easy: accumulator.easy + group.easy,
      medium: accumulator.medium + group.medium,
      hard: accumulator.hard + group.hard,
    }),
    { easy: 0, medium: 0, hard: 0 },
  );

  const recommendationData = [
    { name: "Easy", value: distributionTotals.easy },
    { name: "Medium", value: distributionTotals.medium },
    { name: "Hard", value: distributionTotals.hard },
  ];

  return (
    <div className="chart-grid">
      <div className="card chart-card">
        <div className="section-heading">
          <h3>Average Performance by Group</h3>
          <p>Highlights achievement gaps across background groups.</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <XAxis dataKey="group" stroke="#5f5b52" />
            <YAxis stroke="#5f5b52" />
            <Tooltip />
            <Bar dataKey="average" fill="#2f6b5f" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card chart-card">
        <div className="section-heading">
          <h3>Recommendation Breakdown</h3>
          <p>Shows how AI content levels are distributed across the dataset.</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={recommendationData} dataKey="value" outerRadius={100} innerRadius={55} paddingAngle={4}>
              {recommendationData.map((entry, index) => (
                <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsCharts;

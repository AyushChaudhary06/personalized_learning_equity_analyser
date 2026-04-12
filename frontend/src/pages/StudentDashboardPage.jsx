import { useState } from "react";

import api from "../api/client";
import RecommendationCard from "../components/RecommendationCard";
import StudentForm from "../components/StudentForm";

function StudentDashboardPage() {
  const [latestStudent, setLatestStudent] = useState(null);
  const [banner, setBanner] = useState("");

  const handleStudentAdded = async (payload) => {
    const { data } = await api.post("/add-student", payload);
    setLatestStudent(data);
    setBanner("Recommendation generated successfully.");
  };

  return (
    <section className="dashboard-layout">
      <div>
        {banner && <div className="status-banner">{banner}</div>}
        <StudentForm onStudentAdded={handleStudentAdded} />
      </div>
      <RecommendationCard student={latestStudent} />
    </section>
  );
}

export default StudentDashboardPage;

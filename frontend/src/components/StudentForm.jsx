import { useState } from "react";

function StudentForm({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    age: 16,
    previous_test_scores: "72, 80, 78",
    learning_time_per_day: 2,
    interaction_level: "Medium",
    background_group: "Intermediate",
  });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        learning_time_per_day: Number(formData.learning_time_per_day),
        previous_test_scores: formData.previous_test_scores
          .split(",")
          .map((item) => Number(item.trim()))
          .filter((item) => !Number.isNaN(item)),
      };
      await onStudentAdded(payload);
      setFormData((current) => ({ ...current, previous_test_scores: "72, 80, 78" }));
    } catch (err) {
      setError(err.response?.data?.detail || "Could not save the student profile.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form className="card student-form" onSubmit={handleSubmit}>
      <div className="section-heading">
        <h2>Student learning profile</h2>
        <p>Enter performance and engagement details to generate a personalized learning path.</p>
      </div>

      <div className="grid-two">
        <label className="field">
          <span>Student Name</span>
          <input name="name" value={formData.name} onChange={handleChange} required />
        </label>

        <label className="field">
          <span>Age</span>
          <input name="age" type="number" min="8" max="100" value={formData.age} onChange={handleChange} required />
        </label>
      </div>

      <label className="field">
        <span>Previous Test Scores</span>
        <input
          name="previous_test_scores"
          value={formData.previous_test_scores}
          onChange={handleChange}
          placeholder="e.g. 68, 74, 81"
          required
        />
      </label>

      <div className="grid-three">
        <label className="field">
          <span>Learning Time / Day</span>
          <input
            name="learning_time_per_day"
            type="number"
            min="0.5"
            step="0.5"
            max="24"
            value={formData.learning_time_per_day}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Interaction Level</span>
          <select name="interaction_level" value={formData.interaction_level} onChange={handleChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <label className="field">
          <span>Background Group</span>
          <select name="background_group" value={formData.background_group} onChange={handleChange}>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </label>
      </div>

      {error && <div className="form-error">{error}</div>}

      <button className="primary-button" type="submit" disabled={pending}>
        {pending ? "Generating..." : "Generate recommendation"}
      </button>
    </form>
  );
}

export default StudentForm;

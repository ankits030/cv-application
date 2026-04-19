import { useState } from "react";

function Education() {
  const [education, setEducation] = useState({
    school: "",
    study: "",
    date: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setEducation({ ...education, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleEdit() {
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div>
        <h2>Education</h2>
        <p>School: {education.school}</p>
        <p>Study: {education.study}</p>
        <p>Date: {education.date}</p>
        <button onClick={handleEdit}>Edit</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Education</h2>

      <input
        type="text"
        name="school"
        placeholder="School Name"
        value={education.school}
        onChange={handleChange}
      />

      <input
        type="text"
        name="study"
        placeholder="Title of Study"
        value={education.study}
        onChange={handleChange}
      />

      <input
        type="text"
        name="date"
        placeholder="Date of Study"
        value={education.date}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Education;
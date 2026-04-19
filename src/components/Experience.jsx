import { useState } from "react";

function Experience() {
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    to: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setExp({ ...exp, [name]: value });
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
        <h2>Experience</h2>
        <p>Company: {exp.company}</p>
        <p>Position: {exp.position}</p>
        <p>Responsibilities: {exp.responsibilities}</p>
        <p>{exp.from} - {exp.to}</p>
        <button onClick={handleEdit}>Edit</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Experience</h2>

      <input
        name="company"
        placeholder="Company Name"
        value={exp.company}
        onChange={handleChange}
      />

      <input
        name="position"
        placeholder="Position Title"
        value={exp.position}
        onChange={handleChange}
      />

      <textarea
        name="responsibilities"
        placeholder="Main Responsibilities"
        value={exp.responsibilities}
        onChange={handleChange}
      />

      <input
        name="from"
        placeholder="From"
        value={exp.from}
        onChange={handleChange}
      />

      <input
        name="to"
        placeholder="Until"
        value={exp.to}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Experience;
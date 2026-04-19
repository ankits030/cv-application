import { useState } from "react";
import "../styles/general.css";

function GeneralInfo() {
  const [info, setInfo] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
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
        <h2>General Information</h2>
        <p>Name: {info.name}</p>
        <p>Email: {info.email}</p>
        <p>Phone: {info.phone}</p>
        <button onClick={handleEdit}>Edit</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>General Information</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={info.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={info.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={info.phone}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default GeneralInfo;
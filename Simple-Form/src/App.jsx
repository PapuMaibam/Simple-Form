import { useState } from "react";
import "./App.css";

export default function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ name, email, password });
  };

  const handleClear = () => {
    setName("");
    setEmail("");
    setPassword("");
    setSubmitted(null);
  };

  return (
    <div className="form-container">
      <h2>Simple Form</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <div>
          <button type="submit" className="like-btn">
            Submit
          </button>
          <button type="button" onClick={handleClear} className="like-btn">
            Clear
          </button>
        </div>
      </form>

      {submitted && (
        <div className="submitted-data">
          <h3>Submitted Data</h3>
          <p>Name: {submitted.name}</p>
          <p>Email: {submitted.email}</p>
          <p>Password: {submitted.password}</p>
        </div>
      )}
    </div>
  );
}

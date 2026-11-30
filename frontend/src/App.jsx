import { useEffect } from "react";
import { useState } from "react";
import "./App.css";


function App() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [appliedDate, setAppliedDate] = useState("");
  const [status, setStatus] = useState("APPLIED");
  const [applications, setApplications] = useState([]);
  useEffect(() => {
  fetch("http://localhost:8080/api/applications")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Could not load applications");
      }
      return response.json();
    })
    .then((data) => setApplications(data))
    .catch((error) => console.error(error));
}, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const newApplication = {
      companyName,
      jobTitle,
      appliedDate,
      status,
    };

    try {
      const response = await fetch("http://localhost:8080/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newApplication),
      });

      if (!response.ok) {
        throw new Error("Could not save the application");
      }

      const savedApplication = await response.json();
      setApplications([...applications, savedApplication]);

      setCompanyName("");
      setJobTitle("");
      setAppliedDate("");
      setStatus("APPLIED");
    } catch (error) {
      alert("Could not save the application. Check that Spring Boot is running.");
      console.error(error);
    }
  }

  return (
    <div>
      <h1>Job Application Tracker</h1>
      <p>Track your job applications in one place.</p>

      <h2>Add a Job Application</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company name"
          value={companyName}
          onChange={(event) => setCompanyName(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Job title"
          value={jobTitle}
          onChange={(event) => setJobTitle(event.target.value)}
          required
        />

        <input
          type="date"
          value={appliedDate}
          onChange={(event) => setAppliedDate(event.target.value)}
          required
        />

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="APPLIED">Applied</option>
          <option value="INTERVIEW">Interview</option>
          <option value="REJECTED">Rejected</option>
          <option value="OFFER">Offer</option>
        </select>

        <button type="submit">Add Application</button>
      </form>

      <h2>My Applications</h2>

      {applications.length === 0 ? (
        <p>No applications added yet.</p>
      ) : (
        <ul>
          {applications.map((application) => (
            <li key={application.id}>
              {application.companyName} — {application.jobTitle} —{" "}
              {application.appliedDate} — {application.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
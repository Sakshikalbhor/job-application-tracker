import { useEffect } from "react";
import { useState } from "react";
import "./App.css";


function App() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [appliedDate, setAppliedDate] = useState("");
  const [status, setStatus] = useState("APPLIED");
  const [interviewNotes, setInterviewNotes] = useState("");
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NEWEST");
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
      interviewNotes,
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
      setInterviewNotes("");
    } catch (error) {
      alert("Could not save the application. Check that Spring Boot is running.");
      console.error(error);
    }
  }
   async function handleDelete(id) {
  try {
    const response = await fetch(`http://localhost:8080/api/applications/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Could not delete application");
    }

    setApplications((currentApplications) =>
      currentApplications.filter((application) => application.id !== id)
    );
  } catch (error) {
    alert("Could not delete the application.");
    console.error(error);
  }
}async function handleEdit(application) {
  const companyName = prompt("Company name:", application.companyName);
  if (companyName === null) return;

  const jobTitle = prompt("Job title:", application.jobTitle);
  if (jobTitle === null) return;

  const appliedDate = prompt("Applied date (YYYY-MM-DD):", application.appliedDate);
  if (appliedDate === null) return;

  const status = prompt(
    "Status (APPLIED, INTERVIEW, REJECTED, OFFER):",
    application.status
  );
  if (status === null) return;
  const interviewNotes = prompt(
  "Interview notes:",
  application.interviewNotes || ""
);
if (interviewNotes === null) return;

  const updatedApplication = {
    ...application,
    companyName,
    jobTitle,
    appliedDate,
    status: status.toUpperCase(),
    interviewNotes,
  };

  try {
    const response = await fetch(
      `http://localhost:8080/api/applications/${application.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedApplication),
      }
    );

    if (!response.ok) {
      throw new Error("Could not update application");
    }

    const savedApplication = await response.json();

    setApplications((currentApplications) =>
      currentApplications.map((item) =>
        item.id === application.id ? savedApplication : item
      )
    );
  } catch (error) {
    alert("Could not update the application.");
    console.error(error);
  }
}
const totalApplications = applications.length;
const appliedCount = applications.filter((application) => application.status === "APPLIED").length;
const interviewCount = applications.filter((application) => application.status === "INTERVIEW").length;
const rejectedCount = applications.filter((application) => application.status === "REJECTED").length;
const offerCount = applications.filter((application) => application.status === "OFFER").length;
  return (
    <div>
      <h1>Job Application Tracker</h1>
      <p>Track your job applications in one place.</p>
<div className="summary-cards">
  <div className="summary-card">
    <h3>Total Applications</h3>
    <p>{totalApplications}</p>
  </div>

  <div className="summary-card">
    <h3>Applied</h3>
    <p>{appliedCount}</p>
  </div>

  <div className="summary-card">
    <h3>Interviews</h3>
    <p>{interviewCount}</p>
  </div>

  <div className="summary-card">
    <h3>Rejected</h3>
    <p>{rejectedCount}</p>
  </div>

  <div className="summary-card">
    <h3>Offers</h3>
    <p>{offerCount}</p>
  </div>
</div>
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
        {status === "INTERVIEW" && (
  <textarea
    placeholder="Interview notes"
    value={interviewNotes}
    onChange={(event) => setInterviewNotes(event.target.value)}
  />
)}
        <select
  value={sortOrder}
  onChange={(event) => setSortOrder(event.target.value)}
>
  <option value="NEWEST">Newest first</option>
  <option value="OLDEST">Oldest first</option>
</select>

        <button type="submit">Add Application</button>
      </form>

      <h2>My Applications</h2>
      <input
  type="text"
  placeholder="Search by company name..."
  value={searchTerm}
  onChange={(event) => setSearchTerm(event.target.value)}
/>
<select
  value={statusFilter}
  onChange={(event) => setStatusFilter(event.target.value)}
>
  <option value="ALL">All statuses</option>
  <option value="APPLIED">Applied</option>
  <option value="INTERVIEW">Interview</option>
  <option value="REJECTED">Rejected</option>
  <option value="OFFER">Offer</option>
</select>

      {applications.length === 0 ? (
        <p>No applications added yet.</p>
      ) : (
        <ul>
          {applications
  .filter((application) =>
    application.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .filter((application) =>
  statusFilter === "ALL" || application.status === statusFilter
)
.sort((a, b) =>
  sortOrder === "NEWEST"
    ? new Date(b.appliedDate) - new Date(a.appliedDate)
    : new Date(a.appliedDate) - new Date(b.appliedDate)
)
  .map((application) => (
            <li key={application.id}>
  {application.companyName} — {application.jobTitle} —{" "}
  {application.appliedDate} — {application.status}
  {application.status === "INTERVIEW" && application.interviewNotes && (
  <span> — Interview notes: {application.interviewNotes}</span>
)}

  <button
  type="button"
  onClick={() => handleEdit(application)}
>
  Edit
</button>

<button
  type="button"
  onClick={() => handleDelete(application.id)}
>
  Delete
</button>
</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
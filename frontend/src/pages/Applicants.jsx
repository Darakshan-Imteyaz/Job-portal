import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./Applicants.css";

function Applicants() {
  const { jobId } = useParams();
  const token = localStorage.getItem("token");

  const [jobTitle, setJobTitle] = useState("");
  const [applicantsList, setApplicantsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getApplicants() {
      try {
        const jobResponse = await axios.get(API_URL + "/jobs/" + jobId);
        setJobTitle(jobResponse.data.title);

        const response = await axios.get(API_URL + "/applications/job/" + jobId, {
          headers: { Authorization: "Bearer " + token },
        });
        setApplicantsList(response.data);
      } catch (err) {
        setError("Something went wrong while loading applicants");
      }
      setLoading(false);
    }

    getApplicants();
  }, [jobId, token]);

  async function handleStatusChange(applicationId, newStatus) {
    try {
      await axios.put(
        API_URL + "/applications/" + applicationId + "/status",
        { status: newStatus },
        { headers: { Authorization: "Bearer " + token } }
      );

      const newList = applicantsList.map((app) => {
        if (app._id === applicationId) {
          return { ...app, status: newStatus };
        }
        return app;
      });
      setApplicantsList(newList);
    } catch (err) {
      alert("Something went wrong while updating the status");
    }
  }

  return (
    <div className="applicants-page">
      <Link to="/my-jobs" className="applicants-back">
        ← Back to My Jobs
      </Link>
      <h1>Applicants for: {jobTitle}</h1>

      {loading && <p className="applicants-message">Loading...</p>}
      {error && <p className="applicants-error">{error}</p>}

      {!loading && !error && applicantsList.length === 0 && (
        <p className="applicants-message">No one has applied to this job yet.</p>
      )}

      <div className="applicants-list">
        {applicantsList.map((app) => (
          <div className="applicant-card" key={app._id}>
            <div className="applicant-details">
              <h3>{app.candidate ? app.candidate.name : "Deleted user"}</h3>
              <p>📧 {app.candidate ? app.candidate.email : "-"}</p>
              <p>
                📄{" "}
                <a href={app.resumeLink} target="_blank" rel="noreferrer">
                  View Resume
                </a>
              </p>
              {app.message && <p className="applicant-text">"{app.message}"</p>}
              <p className="applicant-date">
                Applied on {new Date(app.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="applicant-status">
              <span className={"status-badge status-" + app.status.toLowerCase()}>
                {app.status}
              </span>
              <select
                value={app.status}
                onChange={(e) => handleStatusChange(app._id, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Applicants;

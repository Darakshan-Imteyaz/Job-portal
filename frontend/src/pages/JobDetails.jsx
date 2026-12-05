import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [resumeLink, setResumeLink] = useState("");
  const [message, setMessage] = useState("");
  const [applyError, setApplyError] = useState("");
  const [applied, setApplied] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    async function getJob() {
      try {
        const response = await axios.get(API_URL + "/jobs/" + id);
        setJob(response.data);
      } catch (err) {
        setError("Job not found or something went wrong");
      }
      setLoading(false);
    }

    async function checkApplied() {
      try {
        const response = await axios.get(API_URL + "/applications/my", {
          headers: { Authorization: "Bearer " + token },
        });
        const sameJob = response.data.filter((app) => app.job && app.job._id === id);
        if (sameJob.length > 0) {
          setApplied(true);
        }
      } catch (err) {
      }
    }

    getJob();
    if (token && role === "candidate") {
      checkApplied();
    }
  }, [id, token, role]);

  async function handleApply(event) {
    event.preventDefault();
    setApplyError("");

    if (!resumeLink.startsWith("http")) {
      setApplyError("Please paste a valid link (starting with http)");
      return;
    }

    try {
      await axios.post(
        API_URL + "/applications/" + id,
        { resumeLink: resumeLink, message: message },
        { headers: { Authorization: "Bearer " + token } }
      );
      setApplied(true);
    } catch (err) {
      if (err.response && err.response.data.message) {
        setApplyError(err.response.data.message);
      } else {
        setApplyError("Something went wrong");
      }
    }
  }

  if (loading) {
    return <p className="details-message">Loading...</p>;
  }

  if (error) {
    return <p className="details-error">{error}</p>;
  }

  return (
    <div className="details-page">
      <div className="details-card">
        <h1>{job.title}</h1>
        <p className="details-company">{job.company}</p>

        <div className="details-info">
          <span>📍 {job.location}</span>
          <span>💼 {job.jobType}</span>
          <span>💰 {job.salary}</span>
        </div>

        <p className="details-date">
          Posted on {new Date(job.createdAt).toLocaleDateString()}
        </p>

        <h3>Job Description</h3>
        <p className="details-description">{job.description}</p>
      </div>

      <div className="details-card">
        <h3>Apply for this job</h3>

        {!token && (
          <p>
            Please <Link to="/login">login</Link> as a candidate to apply.
          </p>
        )}

        {token && role === "employer" && (
          <p>You are logged in as an employer. Only candidates can apply.</p>
        )}

        {token && role === "candidate" && applied && (
          <p className="details-success">
            ✅ You have applied to this job. Check the status in{" "}
            <Link to="/my-applications">My Applications</Link>.
          </p>
        )}

        {token && role === "candidate" && !applied && (
          <form className="apply-form" onSubmit={handleApply}>
            {applyError && <p className="details-error">{applyError}</p>}

            <label>Resume Link (Google Drive)</label>
            <input
              type="text"
              placeholder="https://drive.google.com/..."
              value={resumeLink}
              onChange={(e) => setResumeLink(e.target.value)}
              required
            />

            <label>Message (optional)</label>
            <textarea
              rows="4"
              placeholder="Why are you a good fit for this job?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit">Apply Now</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default JobDetails;

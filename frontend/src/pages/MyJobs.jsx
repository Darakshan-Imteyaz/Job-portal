import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./MyJobs.css";

function MyJobs() {
  const [jobsList, setJobsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    async function getMyJobs() {
      try {
        const response = await axios.get(API_URL + "/jobs/my", {
          headers: { Authorization: "Bearer " + token },
        });
        setJobsList(response.data);
      } catch (err) {
        setError("Something went wrong while loading your jobs");
      }
      setLoading(false);
    }

    getMyJobs();
  }, [token]);

  async function handleDelete(jobId) {
    const sure = window.confirm("Are you sure you want to delete this job?");
    if (!sure) {
      return;
    }

    try {
      await axios.delete(API_URL + "/jobs/" + jobId, {
        headers: { Authorization: "Bearer " + token },
      });
      const newList = jobsList.filter((job) => job._id !== jobId);
      setJobsList(newList);
    } catch (err) {
      alert("Something went wrong while deleting");
    }
  }

  return (
    <div className="myjobs-page">
      <div className="myjobs-header">
        <h1>My Jobs</h1>
        <Link to="/post-job" className="myjobs-post-button">
          + Post New Job
        </Link>
      </div>

      {loading && <p className="myjobs-message">Loading...</p>}
      {error && <p className="myjobs-error">{error}</p>}

      {!loading && !error && jobsList.length === 0 && (
        <p className="myjobs-message">You have not posted any jobs yet.</p>
      )}

      <div className="myjobs-list">
        {jobsList.map((job) => (
          <div className="myjobs-card" key={job._id}>
            <div>
              <h3>{job.title}</h3>
              <p className="myjobs-info">
                {job.company} • {job.location} • {job.jobType}
              </p>
              <p className="myjobs-date">
                Posted on {new Date(job.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="myjobs-buttons">
              <Link to={"/applicants/" + job._id} className="btn-applicants">
                View Applicants
              </Link>
              <Link to={"/edit-job/" + job._id} className="btn-edit">
                Edit
              </Link>
              <button className="btn-delete" onClick={() => handleDelete(job._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyJobs;

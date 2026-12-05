import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./MyApplications.css";

function MyApplications() {
  const [applicationsList, setApplicationsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    async function getMyApplications() {
      try {
        const response = await axios.get(API_URL + "/applications/my", {
          headers: { Authorization: "Bearer " + token },
        });
        setApplicationsList(response.data);
      } catch (err) {
        setError("Something went wrong while loading your applications");
      }
      setLoading(false);
    }

    getMyApplications();
  }, [token]);

  const pendingCount = applicationsList.filter((app) => app.status === "Pending").length;
  const acceptedCount = applicationsList.filter((app) => app.status === "Accepted").length;
  const rejectedCount = applicationsList.filter((app) => app.status === "Rejected").length;

  return (
    <div className="myapps-page">
      <h1>My Applications</h1>

      {loading && <p className="myapps-message">Loading...</p>}
      {error && <p className="myapps-error">{error}</p>}

      {!loading && !error && applicationsList.length === 0 && (
        <p className="myapps-message">
          You have not applied to any jobs yet. <Link to="/">Browse jobs</Link>
        </p>
      )}

      {applicationsList.length > 0 && (
        <div className="myapps-summary">
          <div className="summary-box">
            <h3>{applicationsList.length}</h3>
            <p>Total</p>
          </div>
          <div className="summary-box">
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
          <div className="summary-box">
            <h3>{acceptedCount}</h3>
            <p>Accepted</p>
          </div>
          <div className="summary-box">
            <h3>{rejectedCount}</h3>
            <p>Rejected</p>
          </div>
        </div>
      )}

      <div className="myapps-list">
        {applicationsList.map((app) => (
          <div className="myapps-card" key={app._id}>
            <div>
              {app.job ? (
                <>
                  <h3>
                    <Link to={"/jobs/" + app.job._id}>{app.job.title}</Link>
                  </h3>
                  <p className="myapps-info">
                    {app.job.company} • {app.job.location} • {app.job.jobType}
                  </p>
                </>
              ) : (
                <h3>This job was removed</h3>
              )}
              <p className="myapps-date">
                Applied on {new Date(app.createdAt).toLocaleDateString()}
              </p>
            </div>

            <span className={"myapps-status myapps-" + app.status.toLowerCase()}>
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyApplications;

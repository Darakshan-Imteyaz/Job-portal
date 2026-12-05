import { Link } from "react-router-dom";
import "./JobCard.css";

function JobCard(props) {
  const job = props.job;

  return (
    <div className="job-card">
      <h3 className="job-card-title">{job.title}</h3>
      <p className="job-card-company">{job.company}</p>

      <div className="job-card-info">
        <span>📍 {job.location}</span>
        <span className="job-card-type">{job.jobType}</span>
      </div>

      <p className="job-card-salary">💰 {job.salary}</p>
      <p className="job-card-date">
        Posted on {new Date(job.createdAt).toLocaleDateString()}
      </p>

      <Link to={"/jobs/" + job._id} className="job-card-button">
        View Details
      </Link>
    </div>
  );
}

export default JobCard;

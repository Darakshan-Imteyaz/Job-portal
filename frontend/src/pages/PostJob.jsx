import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";
import "./PostJob.css";

function PostJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("Full-time");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function getJob() {
      try {
        const response = await axios.get(API_URL + "/jobs/" + id);
        setTitle(response.data.title);
        setCompany(response.data.company);
        setLocation(response.data.location);
        setJobType(response.data.jobType);
        setSalary(response.data.salary);
        setDescription(response.data.description);
      } catch (err) {
        setError("Could not load the job");
      }
    }

    if (id) {
      getJob();
    } else {
      setTitle("");
      setCompany("");
      setLocation("");
      setJobType("Full-time");
      setSalary("");
      setDescription("");
      setError("");
    }
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const jobData = {
      title: title,
      company: company,
      location: location,
      jobType: jobType,
      salary: salary,
      description: description,
    };
    const config = { headers: { Authorization: "Bearer " + token } };

    try {
      if (id) {
        await axios.put(API_URL + "/jobs/" + id, jobData, config);
      } else {
        await axios.post(API_URL + "/jobs", jobData, config);
      }
      navigate("/my-jobs");
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong");
      }
    }
  }

  return (
    <div className="postjob-page">
      <form className="postjob-form" onSubmit={handleSubmit}>
        <h2>{id ? "Edit Job" : "Post a New Job"}</h2>

        {error && <p className="postjob-error">{error}</p>}

        <label>Job Title</label>
        <input
          type="text"
          placeholder="e.g. React Developer"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Company Name</label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <label>Location</label>
        <input
          type="text"
          placeholder="e.g. Pune or Remote"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <label>Job Type</label>
        <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>

        <label>Salary</label>
        <input
          type="text"
          placeholder="e.g. 6 LPA or 15000/month"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <label>Description</label>
        <textarea
          rows="6"
          placeholder="Skills needed, responsibilities, etc."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">{id ? "Save Changes" : "Post Job"}</button>
      </form>
    </div>
  );
}

export default PostJob;

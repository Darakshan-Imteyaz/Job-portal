import { useState, useEffect } from "react";
import axios from "axios";
import API_URL from "../api";
import JobCard from "../components/JobCard";
import FilterBar from "../components/FilterBar";
import "./Home.css";

function Home() {
  const [jobsList, setJobsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  useEffect(() => {
    async function getJobs() {
      try {
        const response = await axios.get(API_URL + "/jobs");
        setJobsList(response.data);
      } catch (err) {
        setError("Something went wrong while loading jobs");
      }
      setLoading(false);
    }

    getJobs();
  }, []);

  const filteredJobs = jobsList.filter((job) => {
    const search = searchText.toLowerCase();
    const title = job.title.toLowerCase();
    const company = job.company.toLowerCase();

    if (search !== "" && !title.includes(search) && !company.includes(search)) {
      return false;
    }

    if (location !== "" && !job.location.toLowerCase().includes(location.toLowerCase())) {
      return false;
    }

    if (jobType !== "" && job.jobType !== jobType) {
      return false;
    }

    return true;
  });

  return (
    <div className="home-page">
      <h1>Find Your Next Job</h1>

      <FilterBar
        searchText={searchText}
        setSearchText={setSearchText}
        location={location}
        setLocation={setLocation}
        jobType={jobType}
        setJobType={setJobType}
      />

      {loading && <p className="home-message">Loading jobs...</p>}
      {error && <p className="home-error">{error}</p>}

      {!loading && !error && filteredJobs.length === 0 && (
        <p className="home-message">No jobs found.</p>
      )}

      <div className="home-job-list">
        {filteredJobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default Home;

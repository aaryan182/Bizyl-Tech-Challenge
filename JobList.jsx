// JobList.jsx
// Sanitized for Bizyl Tech Challenge

import React, { useEffect, useState } from "react";

// Custom hook for fetching jobs
const useJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("/api/jobs");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return { jobs, loading, error };
};

// Helper function to filter jobs
const filterJobs = (jobs, filterType) => {
  return filterType === "all"
    ? jobs
    : jobs.filter((job) => job.type === filterType);
};

// Job type filter component
const JobTypeFilter = ({ filterType, onFilterChange }) => {
  const jobTypes = [
    { value: "all", label: "All Types" },
    { value: "full-time", label: "Full-time" },
    { value: "part-time", label: "Part-time" },
    { value: "remote", label: "Remote" },
  ];

  return (
    <div style={{ marginBottom: "20px" }}>
      <label htmlFor="job-type-filter" style={{ marginRight: "10px" }}>
        Filter by type:
      </label>
      <select
        id="job-type-filter"
        value={filterType}
        onChange={(e) => onFilterChange(e.target.value)}
        style={{
          padding: "5px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      >
        {jobTypes.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// Individual job item component
const JobItem = ({ job }) => (
  <li
    style={{
      marginBottom: "15px",
      padding: "10px",
      border: "1px solid #eee",
      borderRadius: "4px",
      backgroundColor: "#f9f9f9",
    }}
  >
    <div style={{ marginBottom: "5px" }}>
      <strong style={{ fontSize: "1.1em" }}>{job.title}</strong>
      <span
        style={{
          marginLeft: "10px",
          padding: "2px 8px",
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "12px",
          fontSize: "0.8em",
        }}
      >
        {job.type}
      </span>
    </div>
    <div style={{ marginBottom: "5px", fontSize: "1em", fontWeight: "500" }}>
      ${job.salary.toLocaleString()}
    </div>
    <div style={{ fontSize: "0.9em", color: "#666" }}>
      Posted: {new Date(job.postedDate).toLocaleDateString()}
    </div>
  </li>
);

// Jobs list component
const JobsList = ({ jobs, filterType }) => {
  const filteredJobs = filterJobs(jobs, filterType);

  if (filteredJobs.length === 0 && filterType !== "all") {
    return <p>No jobs found for the selected filter.</p>;
  }

  return (
    <div>
      <p style={{ marginBottom: "15px", fontStyle: "italic" }}>
        Showing {filteredJobs.length} of {jobs.length} jobs
      </p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredJobs.map((job) => (
          <JobItem key={job.id} job={job} />
        ))}
      </ul>
    </div>
  );
};

// Loading component
const LoadingSpinner = () => (
  <div style={{ textAlign: "center", padding: "20px" }}>
    <div>Loading jobs...</div>
  </div>
);

// Error component
const ErrorMessage = () => (
  <div
    style={{
      color: "red",
      padding: "10px",
      backgroundColor: "#fee",
      border: "1px solid #fcc",
      borderRadius: "4px",
      textAlign: "center",
    }}
  >
    Error loading jobs. Please try again later.
  </div>
);

// Main JobList component
const JobList = () => {
  const { jobs, loading, error } = useJobs();
  const [filterType, setFilterType] = useState("all");

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Job Board</h2>

      <JobTypeFilter filterType={filterType} onFilterChange={setFilterType} />

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage />}
      {!loading && !error && <JobsList jobs={jobs} filterType={filterType} />}
    </div>
  );
};

export default JobList;

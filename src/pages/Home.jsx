import { useEffect, useState } from "react";
import { api } from "../api.js";
import Filters from "../component/Filters.jsx";
import JobCard from "../component/JobCard.jsx";
import JobDetailsModal from "../component/JobDetailsModal.jsx";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [salaryFilter, setSalaryFilter] = useState("");

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  // Load all jobs from backend
  const load = async () => {
    try {
      const { data } = await api.get("/jobs"); // fetch all jobs
      setJobs(data);
    } catch (err) {
      console.error("Failed to load jobs:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Filter jobs on frontend based on user inputs
  const filteredJobs = jobs.filter((job) => {
    const jobMax = job.max_salary || 0;

    return (
      job.title.toLowerCase().includes(q.toLowerCase()) &&
      job.location.toLowerCase().includes(location.toLowerCase()) &&
      (type ? job.job_type === type : true) &&
      (salaryFilter ? jobMax >= salaryFilter : true) // salary filter
    );
  });

  return (
    <>
      <Filters
        q={q}
        setQ={setQ}
        location={location}
        setLocation={setLocation}
        type={type}
        setType={setType}
        salaryFilter={salaryFilter}
        setSalaryFilter={setSalaryFilter}
      />

      <div className="grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onOpen={(job) => {
                setSelected(job);
                setOpen(true);
              }}
            />
          ))
        ) : (
          <div className="help">No jobs found. Try different filters.</div>
        )}
      </div>

      <JobDetailsModal
        open={open}
        onClose={() => setOpen(false)}
        job={selected || {}}
      />
    </>
  );
}

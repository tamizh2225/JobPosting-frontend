export default function JobCard({ job, onOpen }) {
  const salary =
    job.min_salary || job.max_salary
      ? `₹${(job.min_salary || 0).toLocaleString()} - ₹${(
          job.max_salary || 0
        ).toLocaleString()}`
      : "—";
  return (
    <div
      className="card"
      onClick={() => onOpen(job)}
      style={{ cursor: "pointer" }}
    >
      <div className="card-head">
        <div className="logo">
          {(job.company || "")[0]?.toUpperCase() || "J"}
        </div>
        <div>
          <div className="title">{job.title}</div>
          <div className="meta">
            <span>{job.job_type}</span>
            <span>{job.location}</span>
            <span>{salary}</span>
          </div>
        </div>
      </div>
      <div className="desc">{job.description?.slice(0, 120) || "—"}</div>
      <div className="card-footer">
        <div className="badge">24h Ago</div>
        <button
          className="apply"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

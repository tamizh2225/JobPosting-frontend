export default function JobDetailsModal({ open, onClose, job }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 style={{ margin: 0 }}>Create Job Opening</h3>
          <button className="close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="meta" style={{ marginBottom: 10 }}>
          <span>{job.company}</span>
          <span>{job.job_type}</span>
          <span>{job.location}</span>
        </div>
        <div className="desc">
          <strong>Description:</strong>
          <br />
          {job.description || "—"}
        </div>

        <div className="desc" style={{ marginTop: 12 }}>
          <strong>Application Deadline:</strong> {job.deadline || "—"}
        </div>
      </div>
    </div>
  );
}

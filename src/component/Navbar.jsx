import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  return (
    <div className="nav">
      <div className="brand">
        <div className="brand-badge"></div>
        <div>Job Posting</div>
      </div>
      <div className="nav-actions">
        <Link
          to="/"
          className={`btn ${loc.pathname === "/" ? "btn-primary" : ""}`}
        >
          Find Jobs
        </Link>
        <Link
          to="/create"
          className={`btn ${loc.pathname === "/create" ? "btn-primary" : ""}`}
        >
          {loc.pathname === "/create" ? "Creating…" : "Create Jobs"}
        </Link>
      </div>
    </div>
  );
}

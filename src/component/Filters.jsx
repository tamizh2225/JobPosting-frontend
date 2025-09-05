export default function Filters({
  q,
  setQ,
  location,
  setLocation,
  type,
  setType,
  salaryFilter,
  setSalaryFilter,
}) {
  return (
    <div className="filters">
      {/* Search by title */}
      <input
        className="input"
        placeholder="Search by Job Title, Role"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {/* Location */}
      <input
        className="input"
        placeholder="Preferred Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      {/* Job type */}
      <select
        className="select"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">Job type</option>
        <option>Full-time</option>
        <option>Part-time</option>
        <option>Contract</option>
        <option>Internship</option>
      </select>

      {/* Salary filter */}
      <div>
        <div className="help">Minimum Salary (Per Month)</div>
        <div className="range">
          <input
            type="number"
            className="input"
            placeholder="₹ Enter amount"
            value={salaryFilter}
            onChange={(e) => setSalaryFilter(+e.target.value || 0)}
          />
        </div>
      </div>
    </div>
  );
}

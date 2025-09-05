import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

export default function CreateJob() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    job_type: "Full-time",
    min_salary: "",
    max_salary: "",
    description: "",
    deadline: "",
  });
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        min_salary: form.min_salary ? Number(form.min_salary) : null,
        max_salary: form.max_salary ? Number(form.max_salary) : null,
      };
      await api.post("/jobs", payload);
      nav("/"); // back to home -> new card appears
    } catch (err) {
      alert(err.response?.data?.message || "Failed to publish");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <div>
        <div className="help">Job Title</div>
        <input
          className="input"
          value={form.title}
          onChange={set("title")}
          placeholder="Full Stack Developer"
          required
        />
      </div>
      <div>
        <div className="help">Company Name</div>
        <input
          className="input"
          value={form.company}
          onChange={set("company")}
          placeholder="Amazon, Microsoft, Swiggy"
          required
        />
      </div>
      <div>
        <div className="help">Location</div>
        <input
          className="input"
          value={form.location}
          onChange={set("location")}
          placeholder="Chennai"
          required
        />
      </div>
      <div>
        <div className="help">Job Type</div>
        <select
          className="select"
          value={form.job_type}
          onChange={set("job_type")}
        >
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Contract</option>
          <option>Internship</option>
        </select>
      </div>
      <div>
        <div className="help">Min Salary (₹)</div>
        <input
          className="input"
          type="number"
          value={form.min_salary}
          onChange={set("min_salary")}
          placeholder="50000"
        />
      </div>
      <div>
        <div className="help">Max Salary (₹)</div>
        <input
          className="input"
          type="number"
          value={form.max_salary}
          onChange={set("max_salary")}
          placeholder="80000"
        />
      </div>
      <textarea
        className="input"
        placeholder="Job Description"
        value={form.description}
        onChange={set("description")}
      />

      <div>
        <div className="help">Application Deadline</div>
        <input
          className="input"
          type="date"
          value={form.deadline}
          onChange={set("deadline")}
        />
      </div>

      <div className="actions">
        <button type="button" className="btn">
          Save Draft ▾
        </button>
        <button className="btn publish" disabled={saving}>
          {saving ? "Publishing…" : "Publish »"}
        </button>
      </div>
    </form>
  );
}

"use client";
import { useState } from "react";
import { DEPARTMENTS } from "../lib/departments";

const EMPTY = { name: "", email: "", department: "", position: "", salary: "" };

export default function EmployeeForm({ employee, onSave, onCancel }) {
  const [values, setValues] = useState(employee ?? EMPTY);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSave(values);
      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  }

  const field = (key, label, props) => (
    <label>
      {label}
      <input required value={values[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })} {...props} />
    </label>
  );

  return (
    <form onSubmit={submit}>
      <h2>{employee ? "Edit employee" : "Add employee"}</h2>
      {field("name", "Name", { minLength: 2, maxLength: 100 })}
      {field("email", "Email", { type: "email", maxLength: 150 })}
      <label>
        Department
        <select required value={values.department} onChange={(e) => setValues({ ...values, department: e.target.value })}>
          <option value="">Choose one</option>
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      {field("position", "Position", { maxLength: 100 })}
      {field("salary", "Salary", { type: "number", min: 0, step: "0.01" })}
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={saving}>{saving ? "Saving…" : employee ? "Save changes" : "Add employee"}</button>
      {employee && <button type="button" className="plain" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

"use client";
import { useCallback, useEffect, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import { DEPARTMENTS } from "../lib/departments";

// One helper for every REST call: returns data or throws the server's message
async function api(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed.");
  return data;
}

export default function Home() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [editing, setEditing] = useState(null);
  const [status, setStatus] = useState("Loading…");

  const load = useCallback(async () => {
    try {
      const list = await api(`/api/employees?${new URLSearchParams({ search, department })}`);
      setEmployees(list);
      setStatus(list.length ? "" : "No employees found. Add one, or change your search.");
    } catch (err) {
      setStatus(err.message);
    }
  }, [search, department]);

  // Wait 300 ms after typing stops before searching
  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  async function save(values) {
    if (editing) await api(`/api/employees/${editing.id}`, "PUT", values);
    else await api("/api/employees", "POST", values);
    setEditing(null);
    await load();
  }

  async function remove(employee) {
    if (!confirm(`Delete ${employee.name}?`)) return;
    try {
      await api(`/api/employees/${employee.id}`, "DELETE");
      if (editing?.id === employee.id) setEditing(null);
      await load();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <main>
      <header>
        <h1>Employee directory</h1>
        <p>Your whole team, in one place.</p>
      </header>
      <div className="stats">
        <div><b>{employees.length}</b>Employees shown</div>
        <div><b>{new Set(employees.map((e) => e.department)).size}</b>Departments shown</div>
        <div><b>{employees.reduce((sum, e) => sum + Number(e.salary), 0).toLocaleString()}</b>Total salary shown</div>
      </div>
      <div className="layout">
        <EmployeeForm key={editing?.id ?? "new"} employee={editing} onSave={save} onCancel={() => setEditing(null)} />
        <section>
          <div className="filters">
            <input aria-label="Search" placeholder="Search name, email or position" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select aria-label="Department" value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All departments</option>
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          {status && <p role="status">{status}</p>}
          {employees.length > 0 && <EmployeeTable employees={employees} onEdit={setEditing} onDelete={remove} />}
        </section>
      </div>
    </main>
  );
}

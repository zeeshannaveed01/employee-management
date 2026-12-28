import { DEPARTMENTS } from "./departments";

export function validateEmployee(body) {
  const text = (v) => (typeof v === "string" ? v.trim() : "");
  const data = {
    name: text(body?.name),
    email: text(body?.email).toLowerCase(),
    department: text(body?.department),
    position: text(body?.position),
    salary: Number(body?.salary),
  };
  const errors = [];
  if (data.name.length < 2 || data.name.length > 100) errors.push("Name must be 2–100 characters.");
  if (data.email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push("Enter a valid email.");
  if (!DEPARTMENTS.includes(data.department)) errors.push("Choose a department.");
  if (!data.position || data.position.length > 100) errors.push("Position is required (max 100 characters).");
  if (body?.salary === "" || body?.salary == null || !(data.salary >= 0 && data.salary < 1e10))
    errors.push("Salary must be a number, 0 or more.");
  return { data, errors };
}

import { db } from "../../../../lib/db";
import { validateEmployee } from "../../../../lib/validate";
import { fail, handleError } from "../../../../lib/http";

async function getId(params) {
  const { id } = await params;
  return /^\d{1,9}$/.test(id) ? Number(id) : null;
}

// Runs a query that should match exactly one employee
async function one(sql, values) {
  try {
    const { rows } = await db.query(sql, values);
    return rows[0] ? Response.json(rows[0]) : fail("Employee not found.", 404);
  } catch (err) {
    return handleError(err);
  }
}

export async function GET(request, { params }) {
  const id = await getId(params);
  if (id === null) return fail("Invalid id.", 400);
  return one("SELECT * FROM employees WHERE id = $1", [id]);
}

export async function PUT(request, { params }) {
  const id = await getId(params);
  if (id === null) return fail("Invalid id.", 400);
  const { data, errors } = validateEmployee(await request.json().catch(() => null));
  if (errors.length) return fail(errors.join(" "), 400);
  return one(
    "UPDATE employees SET name=$1, email=$2, department=$3, position=$4, salary=$5 WHERE id=$6 RETURNING *",
    [data.name, data.email, data.department, data.position, data.salary, id]
  );
}

export async function DELETE(request, { params }) {
  const id = await getId(params);
  if (id === null) return fail("Invalid id.", 400);
  return one("DELETE FROM employees WHERE id = $1 RETURNING *", [id]);
}

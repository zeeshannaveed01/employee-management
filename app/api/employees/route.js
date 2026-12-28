import { db } from "../../../lib/db";
import { validateEmployee } from "../../../lib/validate";
import { fail, handleError } from "../../../lib/http";

export const dynamic = "force-dynamic";

// GET /api/employees?search=ali&department=HR
export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const search = params.get("search")?.trim() || "";
  const department = params.get("department") || "";
  try {
    // $1 and $2 are placeholders: this prevents SQL injection
    const { rows } = await db.query(
      `SELECT * FROM employees
       WHERE ($1 = '' OR strpos(lower(name || ' ' || email || ' ' || position), lower($1)) > 0)
         AND ($2 = '' OR department = $2)
       ORDER BY id DESC`,
      [search, department]
    );
    return Response.json(rows);
  } catch (err) {
    return handleError(err);
  }
}

// POST /api/employees
export async function POST(request) {
  const { data, errors } = validateEmployee(await request.json().catch(() => null));
  if (errors.length) return fail(errors.join(" "), 400);
  try {
    const { rows } = await db.query(
      "INSERT INTO employees (name, email, department, position, salary) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [data.name, data.email, data.department, data.position, data.salary]
    );
    return Response.json(rows[0], { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}

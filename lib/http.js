export const fail = (message, status) => Response.json({ error: message }, { status });

// Turns database errors into readable API responses
export function handleError(err) {
  if (err.code === "23505") return fail("An employee with this email already exists.", 409);
  console.error(err);
  return fail("Something went wrong on the server.", 500);
}

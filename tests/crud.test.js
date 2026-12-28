// Run "npm run dev" first, then "npm test" in a second terminal
const test = require("node:test");
const assert = require("node:assert");

const URL_ = "http://localhost:3000/api/employees";
const email = `test${Date.now()}@example.com`;
const person = { name: "Test User", email, department: "HR", position: "Officer", salary: 50000 };

async function call(path = "", method = "GET", body) {
  const res = await fetch(URL_ + path, { method, body: body && JSON.stringify(body) });
  return { status: res.status, data: await res.json() };
}

test("employee CRUD, search, filter and errors", async () => {
  const created = await call("", "POST", person);
  assert.equal(created.status, 201);
  const id = created.data.id;

  assert.equal((await call(`/${id}`)).data.email, email);
  assert.equal((await call(`?search=${email}&department=HR`)).data.length, 1);
  assert.equal((await call(`?search=${email}&department=Sales`)).data.length, 0);

  const updated = await call(`/${id}`, "PUT", { ...person, position: "Manager" });
  assert.equal(updated.data.position, "Manager");

  assert.equal((await call("", "POST", person)).status, 409); // duplicate email
  assert.equal((await call("", "POST", { name: "" })).status, 400); // invalid input
  assert.equal((await call("/abc")).status, 400); // invalid id

  assert.equal((await call(`/${id}`, "DELETE")).status, 200);
  assert.equal((await call(`/${id}`)).status, 404);
});

export default function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr><th>Name</th><th>Department</th><th>Position</th><th>Salary</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td>{e.name}<small>{e.email}</small></td>
              <td>{e.department}</td>
              <td>{e.position}</td>
              <td>{Number(e.salary).toLocaleString()}</td>
              <td>
                <button className="plain" onClick={() => onEdit(e)}>Edit</button>
                <button className="plain danger" onClick={() => onDelete(e)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

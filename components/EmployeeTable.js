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
              <td>
                <div className="person">
                  <span className={`avatar ${e.department}`}>{e.name[0].toUpperCase()}</span>
                  <div>{e.name}<small>{e.email}</small></div>
                </div>
              </td>
              <td><span className={`badge ${e.department}`}>{e.department}</span></td>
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

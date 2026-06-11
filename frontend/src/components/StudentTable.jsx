export default function StudentTable({ students, remove, editStudent, viewStudent, }) {
  return (
    <table className="w-full bg-white shadow rounded-xl overflow-hidden">
      <thead className="bg-indigo-600 text-white">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {(students || []).map((student) => (
          <tr key={student.id} className="text-center border-b">
            <td>{student.id}</td>

            <td>
              {student.first_name} {student.last_name}
            </td>

            <td>{student.email}</td>

            <td>{student.phone}</td>

            <td className="space-x-2">
              <button
                onClick={() => viewStudent(student.id)}
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                View
              </button>

              <button
                onClick={() => editStudent(student)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => remove(student.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

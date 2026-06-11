export default function StudentDetails({ student, closeModal }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-[500px]">
        <h2 className="text-2xl font-bold mb-4">Student Details</h2>

        <p>
          Name: {student.first_name} {student.last_name}
        </p>

        <p>Email: {student.email}</p>

        <p>Phone: {student.phone}</p>

        <h3 className="font-bold mt-4">Marks</h3>

        <ul>
          {student.marks?.length > 0 ? (
            student.marks.map((mark) => (
              <li key={mark.id}>
                {mark.subject} - {mark.marks}
              </li>
            ))
          ) : (
            <li>No Marks Found</li>
          )}
        </ul>

        <button
          onClick={closeModal}
          className="bg-red-500 text-white px-4 py-2 mt-4 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

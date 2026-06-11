import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import Pagination from "../components/Pagination";
import StudentDetails from "../components/StudentDetails";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [editingStudent, setEditingStudent] = useState(null);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/students?page=${page}&limit=5`,
      );

      const data = await res.json();

      setStudents(data.students || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page]);

  const remove = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/students/${id}`, {
        method: "DELETE",
      });

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const editStudent = async (student) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/students/${student.id}`,
      );

      const data = await res.json();

      setEditingStudent(data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStudent = async (updatedData) => {
    try {
      await fetch(`http://localhost:5000/api/students/${editingStudent.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      setEditingStudent(null);

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const viewStudent = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/students/${id}`);

      const data = await res.json();

      setSelectedStudent(data);
    } catch (error) {
      console.log(error);
    }
  };

  const closeModal = () => {
    setSelectedStudent(null);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-5">
        <StudentForm
          refresh={fetchStudents}
          editingStudent={editingStudent}
          updateStudent={updateStudent}
        />

        <div className="mt-6">
          <StudentTable
            students={students}
            remove={remove}
            editStudent={editStudent}
            viewStudent={viewStudent}
          />
        </div>

        <Pagination page={page} totalPages={totalPages} setPage={setPage} />

        {selectedStudent && (
          <StudentDetails student={selectedStudent} closeModal={closeModal} />
        )}
      </div>
    </>
  );
}

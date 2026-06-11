import { useState, useEffect } from "react";

export default function StudentForm({
  refresh,
  editingStudent,
  updateStudent,
}) {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    subject: "",
    marks: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setForm({
        first_name:
          editingStudent.first_name || "",
        last_name:
          editingStudent.last_name || "",
        email:
          editingStudent.email || "",
        phone:
          editingStudent.phone || "",
        subject:
          editingStudent.marks?.[0]?.subject || "",
        marks:
          editingStudent.marks?.[0]?.marks || "",
      });
    }
  }, [editingStudent]);

  const resetForm = () => {
    setForm({
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      subject: "",
      marks: "",
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.first_name.trim()) {
      return alert("First Name is required");
    }

    if (!form.last_name.trim()) {
      return alert("Last Name is required");
    }

    if (!form.email.includes("@")) {
      return alert(
        "Please enter valid email"
      );
    }

    if (form.phone.length !== 10) {
      return alert(
        "Phone number must be 10 digits"
      );
    }

    if (!form.subject.trim()) {
      return alert("Subject is required");
    }

    if (
      form.marks === "" ||
      Number(form.marks) < 0 ||
      Number(form.marks) > 100
    ) {
      return alert(
        "Marks must be between 0 and 100"
      );
    }

    try {
      // UPDATE STUDENT
      if (editingStudent) {
        await updateStudent({
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email,
          phone: form.phone,
          subject: form.subject,
          marks: Number(form.marks),
        });

        alert(
          "Student Updated Successfully"
        );

        resetForm();
        return;
      }

      // ADD STUDENT
      const payload = {
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        phone: form.phone,
        marks: [
          {
            subject: form.subject,
            marks: Number(form.marks),
          },
        ],
      };

      const response = await fetch(
        "http://localhost:5000/api/students",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        return alert(data.message);
      }

      alert(
        "Student Added Successfully"
      );

      refresh();
      resetForm();
    } catch (error) {
      console.log(error);
      alert(
        "Something went wrong"
      );
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white p-6 rounded-xl shadow"
    >
      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="First Name"
          className="border p-3 rounded"
          value={form.first_name}
          onChange={(e) =>
            setForm({
              ...form,
              first_name:
                e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Last Name"
          className="border p-3 rounded"
          value={form.last_name}
          onChange={(e) =>
            setForm({
              ...form,
              last_name:
                e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email:
                e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Phone"
          className="border p-3 rounded"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone:
                e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Subject"
          className="border p-3 rounded"
          value={form.subject}
          onChange={(e) =>
            setForm({
              ...form,
              subject:
                e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Marks"
          className="border p-3 rounded"
          value={form.marks}
          onChange={(e) =>
            setForm({
              ...form,
              marks:
                e.target.value,
            })
          }
        />

      </div>

      <button
        type="submit"
        className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded"
      >
        {editingStudent
          ? "Update Student"
          : "Add Student"}
      </button>
    </form>
  );
}
const pool = require("../config/db");

exports.createStudent = async (req, res) => {
  try {
    const { first_name, last_name, email, phone, marks } = req.body;

    const studentResult = await pool.query(
      `
      INSERT INTO students
      (first_name,last_name,email,phone)
      VALUES($1,$2,$3,$4)
      RETURNING *
      `,
      [first_name, last_name, email, phone]
    );

    const student = studentResult.rows[0];

    if (marks && marks.length > 0) {
      for (const item of marks) {
        await pool.query(
          `
          INSERT INTO marks
          (student_id,subject,marks)
          VALUES($1,$2,$3)
          `,
          [student.id, item.subject, item.marks]
        );
      }
    }

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.getStudents = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const offset = (page - 1) * limit;

    const totalResult = await pool.query(
      "SELECT COUNT(*) FROM students"
    );

    const totalRecords = Number(totalResult.rows[0].count);

    const result = await pool.query(
      `
      SELECT *
      FROM students
      ORDER BY id DESC
      LIMIT $1 OFFSET $2
      `,
      [limit, offset]
    );

    res.json({
      totalRecords,
      currentPage: page,
      totalPages: Math.ceil(totalRecords / limit),
      students: result.rows,
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const id = req.params.id;

    const student = await pool.query(
      "SELECT * FROM students WHERE id=$1",
      [id]
    );

    const marks = await pool.query(
      "SELECT * FROM marks WHERE student_id=$1",
      [id]
    );

    res.json({
      ...student.rows[0],
      marks: marks.rows,
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      first_name,
      last_name,
      email,
      phone,
      subject,
      marks,
    } = req.body;

    const studentResult = await pool.query(
      `
      UPDATE students
      SET
      first_name=$1,
      last_name=$2,
      email=$3,
      phone=$4
      WHERE id=$5
      RETURNING *
      `,
      [
        first_name,
        last_name,
        email,
        phone,
        id,
      ]
    );

    await pool.query(
      `
      UPDATE marks
      SET
      subject=$1,
      marks=$2
      WHERE student_id=$3
      `,
      [
        subject,
        marks,
        id,
      ]
    );

    res.status(200).json({
      success: true,
      message:
        "Student Updated Successfully",
      student:
        studentResult.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM students WHERE id=$1",
      [req.params.id]
    );

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};


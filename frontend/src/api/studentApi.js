const BASE_URL =
  "http://localhost:5000/api/students";

export const getStudents = async (
  page = 1,
  limit = 5
) => {
  try {
    const response = await fetch(
      `${BASE_URL}?page=${page}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(
        "Failed to fetch students"
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return {
      students: [],
      totalPages: 0,
      totalRecords: 0,
    };
  }
};

export const getStudentById = async (
  id
) => {
  try {
    const response = await fetch(
      `${BASE_URL}/${id}`
    );

    if (!response.ok) {
      throw new Error(
        "Student not found"
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const createStudent = async (
  student
) => {
  try {
    const response = await fetch(
      BASE_URL,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(student),
      }
    );

    return await response.json();
  } catch (error) {
    console.error(error);
  }
};

export const updateStudent = async (
  id,
  student
) => {
  try {
    const response = await fetch(
      `${BASE_URL}/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(student),
      }
    );

    return await response.json();
  } catch (error) {
    console.error(error);
  }
};

export const deleteStudent = async (
  id
) => {
  try {
    const response = await fetch(
      `${BASE_URL}/${id}`,
      {
        method: "DELETE",
      }
    );

    return await response.json();
  } catch (error) {
    console.error(error);
  }
};
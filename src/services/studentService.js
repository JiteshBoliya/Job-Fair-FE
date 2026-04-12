import axios from "axios";

const API_URL = "https://job-fair-be.onrender.com/api/students";

// Register Student
export const registerStudent = async (formData) => {
  try {
    const response = await axios.post(
      `${API_URL}/register-student`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};

// Fetch student list
export const fetchStudents = async () => {
  try {
    const response = await axios.get(`${API_URL}/get-students`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Unable to fetch students" };
  }
};

// Fetch single student detail
export const fetchStudentById = async (studentId) => {
  try {
    const response = await axios.get(`${API_URL}/get-student/${studentId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Unable to fetch student details" };
  }
};
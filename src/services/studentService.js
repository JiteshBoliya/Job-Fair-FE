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
import axios from 'axios';

const API_URL = 'https://job-fair-be.onrender.com/api/companies';

export const registerCompany = async (companyData) => {
  try {
    const response = await axios.post(`${API_URL}/register-company`, companyData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Something went wrong while registering the company' };
  }
};

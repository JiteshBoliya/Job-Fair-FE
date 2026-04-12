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

export const fetchCompanies = async () => {
  try {
    const response = await axios.get(`${API_URL}/get-companies`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Unable to fetch companies' };
  }
};

export const fetchCompanyById = async (companyId) => {
  try {
    const response = await axios.get(`${API_URL}/get-company/${companyId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Unable to fetch company details' };
  }
};

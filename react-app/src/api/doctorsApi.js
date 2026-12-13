import axios from 'axios';

// All requests to the REST API (server/ folder) are collected in this file
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// removes empty filters, so the URL contains only the selected ones
const cleanParams = (filters) =>
  Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));

// GET /doctors?specialty=...&experience=...&price=...
export const getDoctors = async (filters = {}) => {
  const response = await api.get('/doctors', { params: cleanParams(filters) });
  return response.data;
};

// GET /doctors/:id
export const getDoctorById = async (id) => {
  const response = await api.get(`/doctors/${id}`);
  return response.data;
};

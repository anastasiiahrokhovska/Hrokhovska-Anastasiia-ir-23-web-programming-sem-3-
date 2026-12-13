// All HTTP requests to the REST API live in this file
const BASE_URL = 'http://localhost:5000/api';
const RESOURCE_URL = `${BASE_URL}/doctors`;

const baseFetch = async (url, method = 'GET', body = null) => {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Request failed with status ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
};

const getAllDoctors = () => baseFetch(RESOURCE_URL);
const getDoctorById = (id) => baseFetch(`${RESOURCE_URL}/${id}`);
const postDoctor = (doctor) => baseFetch(RESOURCE_URL, 'POST', doctor);
const updateDoctor = (id, doctor) => baseFetch(`${RESOURCE_URL}/${id}`, 'PUT', doctor);
const deleteDoctor = (id) => baseFetch(`${RESOURCE_URL}/${id}`, 'DELETE');

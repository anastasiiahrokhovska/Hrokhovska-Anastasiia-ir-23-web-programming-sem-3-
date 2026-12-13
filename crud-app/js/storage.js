// Doctors are kept in localStorage until the REST API appears (lab 5)
const STORAGE_KEY = 'trafalgar-doctors';

const loadDoctors = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(doctors));
  return [...doctors];
};

const saveDoctors = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const addDoctor = (doctor) => {
  const items = loadDoctors();
  const nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  saveDoctors([...items, { id: nextId, ...doctor }]);
};

const getDoctorById = (id) => loadDoctors().find((doctor) => doctor.id === id);

const updateDoctor = (id, changes) => {
  const items = loadDoctors().map((doctor) =>
    doctor.id === id ? { ...doctor, ...changes } : doctor
  );
  saveDoctors(items);
};

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'doctors.json');

const app = express();
app.use(cors());
app.use(express.json());

// the frontend from crud-app/ is also available on http://localhost:5000/
app.use(express.static(path.join(__dirname, '..', 'crud-app')));

const readDoctors = () => JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
const writeDoctors = (doctors) => fs.writeFileSync(DB_FILE, JSON.stringify(doctors, null, 2));

const validateDoctor = ({ name, specialty, experience, price }) => {
  const errors = [];
  if (typeof name !== 'string' || name.trim().length < 3) errors.push('name must have at least 3 characters');
  if (typeof specialty !== 'string' || !specialty.trim()) errors.push('specialty is required');
  if (!Number.isInteger(experience) || experience < 0 || experience > 60) errors.push('experience must be an integer from 0 to 60');
  if (!Number.isInteger(price) || price < 1 || price > 1000) errors.push('price must be an integer from 1 to 1000');
  return errors;
};

// small artificial delay, so the loader on the React pages is visible
const DELAY_MS = Number(process.env.DELAY_MS ?? 600);
app.use('/api', (req, res, next) => setTimeout(next, DELAY_MS));

// READ all, optional filters: ?specialty=Surgeon&experience=10&price=60&search=olena
app.get('/api/doctors', (req, res) => {
  const { specialty, experience, price, search } = req.query;

  const doctors = readDoctors()
    .filter((doctor) => !specialty || doctor.specialty === specialty)
    .filter((doctor) => !experience || doctor.experience >= Number(experience))
    .filter((doctor) => !price || doctor.price <= Number(price))
    .filter((doctor) => !search || doctor.name.toLowerCase().includes(search.toLowerCase()));

  res.json(doctors);
});

// READ one
app.get('/api/doctors/:id', (req, res) => {
  const doctor = readDoctors().find((item) => item.id === Number(req.params.id));
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
  res.json(doctor);
});

// CREATE
app.post('/api/doctors', (req, res) => {
  const errors = validateDoctor(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join('; ') });

  const doctors = readDoctors();
  const { name, specialty, experience, price, description = '' } = req.body;
  const doctor = {
    id: doctors.reduce((max, item) => Math.max(max, item.id), 0) + 1,
    name: name.trim(),
    specialty,
    experience,
    price,
    description,
  };
  writeDoctors([...doctors, doctor]);
  res.status(201).json(doctor);
});

// UPDATE
app.put('/api/doctors/:id', (req, res) => {
  const id = Number(req.params.id);
  const doctors = readDoctors();
  if (!doctors.some((item) => item.id === id)) return res.status(404).json({ message: 'Doctor not found' });

  const errors = validateDoctor(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join('; ') });

  const { name, specialty, experience, price } = req.body;
  const previous = doctors.find((item) => item.id === id);
  const updated = { ...previous, name: name.trim(), specialty, experience, price };
  writeDoctors(doctors.map((item) => (item.id === id ? updated : item)));
  res.json(updated);
});

// DELETE
app.delete('/api/doctors/:id', (req, res) => {
  const id = Number(req.params.id);
  const doctors = readDoctors();
  if (!doctors.some((item) => item.id === id)) return res.status(404).json({ message: 'Doctor not found' });

  writeDoctors(doctors.filter((item) => item.id !== id));
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Trafalgar API is running on http://localhost:${PORT}`);
});

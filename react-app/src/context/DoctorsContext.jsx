import { createContext, useContext, useState } from 'react';
import initialDoctors from '../data/doctors';

const DoctorsContext = createContext(null);

export function DoctorsProvider({ children }) {
  const [doctors] = useState(initialDoctors);

  const getDoctorById = (id) => doctors.find((doctor) => doctor.id === Number(id));

  return (
    <DoctorsContext.Provider value={{ doctors, getDoctorById }}>
      {children}
    </DoctorsContext.Provider>
  );
}

export const useDoctors = () => useContext(DoctorsContext);

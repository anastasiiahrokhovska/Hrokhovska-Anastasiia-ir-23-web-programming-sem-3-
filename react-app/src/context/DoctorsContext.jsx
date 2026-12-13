import { createContext, useCallback, useContext, useState } from 'react';
import { getDoctors } from '../api/doctorsApi';

const DoctorsContext = createContext(null);

export function DoctorsProvider({ children }) {
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // loads the list from the backend; filters are passed as URL parameters
  const fetchDoctors = useCallback(async (filters = {}) => {
    setIsLoading(true);
    setError('');
    try {
      setDoctors(await getDoctors(filters));
    } catch (requestError) {
      setError('Cannot load doctors. Check that the server is running.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <DoctorsContext.Provider value={{ doctors, isLoading, error, fetchDoctors }}>
      {children}
    </DoctorsContext.Provider>
  );
}

export const useDoctors = () => useContext(DoctorsContext);

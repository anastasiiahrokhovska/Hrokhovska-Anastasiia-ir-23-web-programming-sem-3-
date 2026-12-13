import { useState } from 'react';
import CatalogFilters from '../../components/CatalogFilters/CatalogFilters';
import DoctorCard from '../../components/DoctorCard/DoctorCard';
import { useDoctors } from '../../context/DoctorsContext';
import './Catalog.css';

function Catalog() {
  const { doctors } = useDoctors();
  const [filters, setFilters] = useState({ specialty: '', experience: '', price: '' });
  const [search, setSearch] = useState('');

  const visibleDoctors = doctors
    .filter((doctor) => !filters.specialty || doctor.specialty === filters.specialty)
    .filter((doctor) => !filters.experience || doctor.experience >= Number(filters.experience))
    .filter((doctor) => !filters.price || doctor.price <= Number(filters.price))
    .filter((doctor) => doctor.name.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <section className="catalog container">
      <h1 className="catalog__title">Catalog</h1>
      <CatalogFilters search={search} onSearch={setSearch} onApply={setFilters} />
      {visibleDoctors.length > 0 ? (
        <ul className="catalog__list">
          {visibleDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </ul>
      ) : (
        <p className="catalog__empty">No doctors match the selected filters.</p>
      )}
    </section>
  );
}

export default Catalog;

import { useEffect, useState } from 'react';
import CatalogFilters from '../../components/CatalogFilters/CatalogFilters';
import DoctorCard from '../../components/DoctorCard/DoctorCard';
import Loader from '../../components/Loader/Loader';
import { useDoctors } from '../../context/DoctorsContext';
import './Catalog.css';

function Catalog() {
  const { doctors, isLoading, error, fetchDoctors } = useDoctors();
  const [search, setSearch] = useState('');

  // GET all doctors when the page opens
  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  // text search stays on the client, the filters are applied by the server
  const visibleDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const renderContent = () => {
    if (isLoading) return <Loader />;
    if (error) return <p className="catalog__empty">{error}</p>;
    if (visibleDoctors.length === 0) {
      return <p className="catalog__empty">No doctors match the selected filters.</p>;
    }
    return (
      <ul className="catalog__list">
        {visibleDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </ul>
    );
  };

  return (
    <section className="catalog container">
      <h1 className="catalog__title">Catalog</h1>
      <CatalogFilters search={search} onSearch={setSearch} onApply={fetchDoctors} />
      {renderContent()}
    </section>
  );
}

export default Catalog;

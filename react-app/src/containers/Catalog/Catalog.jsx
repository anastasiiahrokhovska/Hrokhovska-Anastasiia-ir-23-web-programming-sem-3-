import CatalogFilters from '../../components/CatalogFilters/CatalogFilters';
import DoctorCard from '../../components/DoctorCard/DoctorCard';
import doctors from '../../data/doctors';
import './Catalog.css';

function Catalog() {
  return (
    <section className="catalog container">
      <h1 className="catalog__title">Catalog</h1>
      <CatalogFilters />
      <ul className="catalog__list">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </ul>
    </section>
  );
}

export default Catalog;

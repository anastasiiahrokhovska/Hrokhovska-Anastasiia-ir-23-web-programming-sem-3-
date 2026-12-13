import { useState } from 'react';
import Select from '../Select/Select';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import './CatalogFilters.css';

const specialtyOptions = [
  { value: '', title: 'All specialties' },
  { value: 'Cardiologist', title: 'Cardiologist' },
  { value: 'Neurologist', title: 'Neurologist' },
  { value: 'Pediatrician', title: 'Pediatrician' },
  { value: 'Dermatologist', title: 'Dermatologist' },
  { value: 'Therapist', title: 'Therapist' },
  { value: 'Surgeon', title: 'Surgeon' },
];

const experienceOptions = [
  { value: '', title: 'Any experience' },
  { value: '5', title: 'From 5 years' },
  { value: '10', title: 'From 10 years' },
  { value: '15', title: 'From 15 years' },
];

const priceOptions = [
  { value: '', title: 'Any price' },
  { value: '40', title: 'Up to $ 40' },
  { value: '60', title: 'Up to $ 60' },
  { value: '100', title: 'Up to $ 100' },
];

const emptyFilters = { specialty: '', experience: '', price: '' };

function CatalogFilters({ search, onSearch, onApply }) {
  // draft values of the selects; they are sent to the page only after "Apply"
  const [filters, setFilters] = useState(emptyFilters);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onApply(filters);
  };

  const handleReset = () => {
    setFilters(emptyFilters);
    onApply(emptyFilters);
    onSearch('');
  };

  return (
    <form className="catalog-filters" onSubmit={handleSubmit}>
      <Select label="Specialty" name="specialty" options={specialtyOptions} value={filters.specialty} onChange={handleChange} />
      <Select label="Experience" name="experience" options={experienceOptions} value={filters.experience} onChange={handleChange} />
      <Select label="Price" name="price" options={priceOptions} value={filters.price} onChange={handleChange} />
      <input
        className="catalog-filters__search"
        type="search"
        placeholder="Search by name..."
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />
      <PrimaryButton type="submit">Apply</PrimaryButton>
      <PrimaryButton variant="outline" onClick={handleReset}>Reset</PrimaryButton>
    </form>
  );
}

export default CatalogFilters;

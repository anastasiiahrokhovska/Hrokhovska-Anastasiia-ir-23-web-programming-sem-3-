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

function CatalogFilters() {
  return (
    <form className="catalog-filters">
      <Select label="Specialty" name="specialty" options={specialtyOptions} />
      <Select label="Experience" name="experience" options={experienceOptions} />
      <Select label="Price" name="price" options={priceOptions} />
      <input className="catalog-filters__search" type="search" placeholder="Search by name..." />
      <PrimaryButton type="submit">Apply</PrimaryButton>
    </form>
  );
}

export default CatalogFilters;

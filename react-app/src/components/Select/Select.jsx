import './Select.css';

function Select({ label, name, options, value, onChange }) {
  return (
    <label className="select">
      <span className="select__label">{label}</span>
      <select className="select__control" name={name} value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.title}
          </option>
        ))}
      </select>
    </label>
  );
}

export default Select;

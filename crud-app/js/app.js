const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const sortToggle = document.getElementById('sort-toggle');
const countButton = document.getElementById('count-button');

// the list now comes from localStorage (see js/storage.js)
const storedDoctors = loadDoctors();
let searchQuery = '';

// search (filter) + sort (sort) are applied to a copy, the source array stays untouched
const getVisibleDoctors = () => {
  const found = storedDoctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchQuery)
  );

  if (sortToggle.checked) {
    return [...found].sort((first, second) => first.price - second.price);
  }

  return found;
};

const refresh = () => {
  renderDoctors(getVisibleDoctors());
};

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  searchQuery = searchInput.value.trim().toLowerCase();
  refresh();
});

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  refresh();
});

sortToggle.addEventListener('change', refresh);

// count (reduce): total consultation price of the doctors that are currently shown
countButton.addEventListener('click', () => {
  const total = getVisibleDoctors().reduce((sum, doctor) => sum + doctor.price, 0);
  renderTotal(total);
});

refresh();

// Everything that touches the DOM lives here
const doctorsList = document.getElementById('doctors-list');
const doctorsEmpty = document.getElementById('doctors-empty');
const totalPrice = document.getElementById('total-price');

const getInitials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const doctorTemplate = ({ id, name, specialty, experience, price }) => `
  <li class="doctor-card" data-id="${id}">
    <span class="doctor-card__avatar">${getInitials(name)}</span>
    <h3 class="doctor-card__name">${name}</h3>
    <p class="doctor-card__specialty">${specialty}</p>
    <p class="doctor-card__info">Experience: <strong>${experience} years</strong></p>
    <p class="doctor-card__info">Consultation: <strong>${price} $</strong></p>
    <div class="doctor-card__actions">
      <a class="button button--secondary" href="edit.html?id=${id}">Edit</a>
      <button class="button button--danger" type="button" data-action="remove">Remove</button>
    </div>
  </li>`;

const renderDoctors = (items) => {
  doctorsList.innerHTML = '';
  items.forEach((doctor) => {
    doctorsList.insertAdjacentHTML('beforeend', doctorTemplate(doctor));
  });
  doctorsEmpty.hidden = items.length > 0;
};

const renderTotal = (value) => {
  totalPrice.textContent = value;
};

const doctorsError = document.getElementById('doctors-error');

const renderError = (message) => {
  doctorsError.textContent = message;
  doctorsError.hidden = !message;
};

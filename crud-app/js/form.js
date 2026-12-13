// One script for both pages: create.html (no id) and edit.html?id=...
const form = document.getElementById('doctor-form');
const doctorId = Number(new URLSearchParams(window.location.search).get('id'));
const isEditPage = form.dataset.mode === 'edit';

const fieldLabels = {
  name: 'Full name',
  specialty: 'Specialty',
  experience: 'Experience',
  price: 'Consultation price',
};

// Turns the browser ValidityState (HTML attributes) into a readable message
const getErrorMessage = (input) => {
  const label = fieldLabels[input.name];
  const { validity } = input;

  if (validity.valueMissing) return `${label} is required`;
  if (validity.tooShort) return `${label} must have at least ${input.minLength} characters`;
  if (validity.patternMismatch) return `${label} may contain only letters, spaces, apostrophes and hyphens`;
  if (validity.rangeUnderflow) return `${label} must be at least ${input.min}`;
  if (validity.rangeOverflow) return `${label} must be at most ${input.max}`;
  if (validity.stepMismatch) return `${label} must be a whole number`;
  return `${label} is incorrect`;
};

const fillForm = (doctor) => {
  form.elements.name.value = doctor.name;
  form.elements.specialty.value = doctor.specialty;
  form.elements.experience.value = doctor.experience;
  form.elements.price.value = doctor.price;
};

const showNotFound = () => {
  openModal({
    title: 'Doctor not found',
    messages: ['Return to the list and choose a doctor to edit'],
    onClose: () => { window.location.href = 'index.html'; },
  });
};

// READ one doctor with GET to prefill the edit form
if (isEditPage) {
  getDoctorById(doctorId).then(fillForm).catch(showNotFound);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const inputs = [...form.elements].filter((element) => element.name);
  inputs.forEach((input) => input.classList.toggle('form__input--invalid', !input.validity.valid));

  if (!form.checkValidity()) {
    const messages = inputs
      .filter((input) => !input.validity.valid)
      .map(getErrorMessage);
    openModal({ title: 'Please fix the form', messages });
    return;
  }

  const doctor = {
    name: form.elements.name.value.trim(),
    specialty: form.elements.specialty.value,
    experience: Number(form.elements.experience.value),
    price: Number(form.elements.price.value),
  };

  // CREATE with POST or UPDATE with PUT
  try {
    if (isEditPage) {
      await updateDoctor(doctorId, doctor);
    } else {
      await postDoctor(doctor);
    }
  } catch (error) {
    openModal({ title: 'Server error', messages: [error.message] });
    return;
  }

  openModal({
    title: isEditPage ? 'Changes saved' : 'Doctor created',
    messages: [`${doctor.name}, ${doctor.specialty}`],
    isSuccess: true,
    onClose: () => { window.location.href = 'index.html'; },
  });
});

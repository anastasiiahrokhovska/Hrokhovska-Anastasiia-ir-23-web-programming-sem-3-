// Styled modal window that replaces alert()
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalList = document.getElementById('modal-list');
const modalClose = document.getElementById('modal-close');

let afterClose = null;

const openModal = ({ title, messages, isSuccess = false, onClose = null }) => {
  modalTitle.textContent = title;
  modalList.innerHTML = messages.map((message) => `<li>${message}</li>`).join('');
  modal.classList.toggle('modal--success', isSuccess);
  modal.classList.add('modal--open');
  afterClose = onClose;
  modalClose.focus();
};

const closeModal = () => {
  modal.classList.remove('modal--open');
  if (afterClose) {
    afterClose();
  }
};

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('modal--open')) {
    closeModal();
  }
});

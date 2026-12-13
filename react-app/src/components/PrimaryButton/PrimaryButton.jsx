import './PrimaryButton.css';

function PrimaryButton({ children, variant = 'filled', type = 'button', onClick }) {
  return (
    <button className={`primary-button primary-button--${variant}`} type={type} onClick={onClick}>
      {children}
    </button>
  );
}

export default PrimaryButton;

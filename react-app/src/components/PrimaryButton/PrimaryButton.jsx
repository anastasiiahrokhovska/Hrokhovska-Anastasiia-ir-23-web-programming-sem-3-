import { Link } from 'react-router-dom';
import './PrimaryButton.css';

// Renders a router link when the "to" prop is passed, otherwise a regular button
function PrimaryButton({ children, variant = 'filled', type = 'button', to, onClick }) {
  const className = `primary-button primary-button--${variant}`;

  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} type={type} onClick={onClick}>
      {children}
    </button>
  );
}

export default PrimaryButton;

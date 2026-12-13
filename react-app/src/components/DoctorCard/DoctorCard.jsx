import PrimaryButton from '../PrimaryButton/PrimaryButton';
import './DoctorCard.css';

const getInitials = (name) => name.split(' ').map((word) => word[0]).join('');

function DoctorCard({ doctor }) {
  const { id, name, specialty, experience, price, description } = doctor;

  return (
    <li className="doctor-card">
      <div className="doctor-card__picture">{getInitials(name)}</div>
      <h3 className="doctor-card__name">{name}</h3>
      <p className="doctor-card__specialty">{specialty} · {experience} years of experience</p>
      <p className="doctor-card__description">{description}</p>
      <div className="doctor-card__footer">
        <p className="doctor-card__price">
          Price: <strong>$ {price}</strong>
        </p>
        <PrimaryButton variant="outline" to={`/catalog/${id}`}>View more</PrimaryButton>
      </div>
    </li>
  );
}

export default DoctorCard;

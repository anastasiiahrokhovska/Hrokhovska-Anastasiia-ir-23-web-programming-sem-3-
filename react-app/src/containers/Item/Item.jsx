import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import Select from '../../components/Select/Select';
import Loader from '../../components/Loader/Loader';
import { getDoctorById } from '../../api/doctorsApi';
import { addToCart } from '../../redux/actions';
import './Item.css';

const formatOptions = [
  { value: 'online', title: 'Online call' },
  { value: 'clinic', title: 'Visit to the clinic' },
];

function Item() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [format, setFormat] = useState('online');
  const [count, setCount] = useState(1);

  // GET one doctor by id from the backend
  useEffect(() => {
    setIsLoading(true);
    getDoctorById(id)
      .then(setDoctor)
      .catch(() => setDoctor(null))
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  if (!doctor) {
    return (
      <section className="item container">
        <h1 className="item__name">Doctor not found</h1>
        <PrimaryButton variant="outline" to="/catalog">Go back</PrimaryButton>
      </section>
    );
  }

  // Redux flow: the action goes to the reducer, the item appears in the store
  const handleAddToCart = () => {
    dispatch(addToCart(doctor, count, format));
    navigate('/cart');
  };

  const { name, specialty, experience, price, description } = doctor;
  const initials = name.split(' ').map((word) => word[0]).join('');

  return (
    <section className="item container">
      <div className="item__main">
        <div className="item__picture">{initials}</div>
        <div className="item__info">
          <ul className="item__tags">
            <li className="item__tag">{specialty}</li>
            <li className="item__tag item__tag--dark">{experience} years of experience</li>
          </ul>
          <h1 className="item__name">{name}</h1>
          <p className="item__description">{description}</p>
          <div className="item__fields">
            <label className="item__field">
              <span className="item__field-label">Consultations</span>
              <input
                className="item__count"
                type="number"
                min="1"
                max="10"
                value={count}
                onChange={(event) => setCount(Math.max(1, Number(event.target.value)))}
              />
            </label>
            <Select
              label="Format"
              name="format"
              options={formatOptions}
              value={format}
              onChange={(event) => setFormat(event.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="item__bottom">
        <p className="item__price">Price: <strong>$ {price * count}</strong></p>
        <div className="item__actions">
          <PrimaryButton variant="outline" to="/catalog">Go back</PrimaryButton>
          <PrimaryButton onClick={handleAddToCart}>Add to cart</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

export default Item;

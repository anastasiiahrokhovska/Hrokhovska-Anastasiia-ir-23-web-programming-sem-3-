import { useDispatch } from 'react-redux';
import { incrementCount, decrementCount, removeFromCart } from '../../redux/actions';
import './CartItem.css';

function CartItem({ item }) {
  const dispatch = useDispatch();
  const { id, name, specialty, price, format, count } = item;
  const initials = name.split(' ').map((word) => word[0]).join('');

  return (
    <li className="cart-item">
      <span className="cart-item__picture">{initials}</span>
      <div className="cart-item__info">
        <h3 className="cart-item__name">{name}</h3>
        <p className="cart-item__details">
          {specialty} · {format === 'online' ? 'Online call' : 'Visit to the clinic'}
        </p>
      </div>
      <div className="cart-item__counter">
        <button className="cart-item__control" type="button" aria-label="Decrease" onClick={() => dispatch(decrementCount(id))}>
          &minus;
        </button>
        <span className="cart-item__count">{count}</span>
        <button className="cart-item__control" type="button" aria-label="Increase" onClick={() => dispatch(incrementCount(id))}>
          +
        </button>
      </div>
      <p className="cart-item__price">$ {price * count}</p>
      <button className="cart-item__remove" type="button" onClick={() => dispatch(removeFromCart(id))}>
        Remove
      </button>
    </li>
  );
}

export default CartItem;

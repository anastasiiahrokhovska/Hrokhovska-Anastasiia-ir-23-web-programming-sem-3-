import { useSelector } from 'react-redux';
import CartItem from '../../components/CartItem/CartItem';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import { selectCartItems, selectCartTotal } from '../../redux/selectors';
import './Cart.css';

function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <section className="cart container">
      <h1 className="cart__title">Shopping cart</h1>
      {items.length > 0 ? (
        <>
          <ul className="cart__list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <p className="cart__total">Total amount: <strong>$ {total}</strong></p>
        </>
      ) : (
        <p className="cart__empty">Your cart is empty. Choose a doctor in the catalog.</p>
      )}
      <div className="cart__actions">
        <PrimaryButton variant="outline" to="/catalog">Back to catalog</PrimaryButton>
        <PrimaryButton>Continue</PrimaryButton>
      </div>
    </section>
  );
}

export default Cart;

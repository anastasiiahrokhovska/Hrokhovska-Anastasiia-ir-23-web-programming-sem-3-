import { combineReducers } from 'redux';
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_COUNT,
  DECREMENT_COUNT,
} from './actionTypes';

const initialCart = {
  items: [],
};

const changeCount = (items, id, delta) =>
  items.map((item) =>
    item.id === id ? { ...item, count: Math.max(1, item.count + delta) } : item
  );

const cartReducer = (state = initialCart, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const { doctor, count, format } = action.payload;
      const isInCart = state.items.some((item) => item.id === doctor.id);

      // the same doctor again: only the number of consultations grows
      if (isInCart) {
        return { ...state, items: changeCount(state.items, doctor.id, count) };
      }

      const { id, name, specialty, price } = doctor;
      return { ...state, items: [...state.items, { id, name, specialty, price, format, count }] };
    }
    case REMOVE_FROM_CART:
      return { ...state, items: state.items.filter((item) => item.id !== action.payload.id) };
    case INCREMENT_COUNT:
      return { ...state, items: changeCount(state.items, action.payload.id, 1) };
    case DECREMENT_COUNT:
      return { ...state, items: changeCount(state.items, action.payload.id, -1) };
    default:
      return state;
  }
};

const rootReducer = combineReducers({
  cart: cartReducer,
});

export default rootReducer;

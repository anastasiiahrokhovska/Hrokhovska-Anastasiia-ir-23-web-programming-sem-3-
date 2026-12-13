import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_COUNT,
  DECREMENT_COUNT,
} from './actionTypes';

export const addToCart = (doctor, count = 1, format = 'online') => ({
  type: ADD_TO_CART,
  payload: { doctor, count, format },
});

export const removeFromCart = (id) => ({
  type: REMOVE_FROM_CART,
  payload: { id },
});

export const incrementCount = (id) => ({
  type: INCREMENT_COUNT,
  payload: { id },
});

export const decrementCount = (id) => ({
  type: DECREMENT_COUNT,
  payload: { id },
});

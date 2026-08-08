import Product from "../../../types/product.type";
import CartActionTypes from "./cart-action.types";

export const toggleCart = () => ({
  type: CartActionTypes.TOGGLE_CART,
})

export const addProductToCart = (payload: Product) => ({
  type: CartActionTypes.ADD_PRODUCT_TO_CART,
  payload
})

export const removeProductFromCart = (payload: string) => ({
  type: CartActionTypes.REMOVE_PRODUCT_FROM_CART,
  payload,
})

export const increaseCartProductQty = (payload: string) => ({
  type: CartActionTypes.INCREASE_CART_PRODUCT_QTY,
  payload,
})

export const decreaseCartProductQty = (payload: string) => ({
  type: CartActionTypes.DECREASE_CART_PRODUCT_QTY,
  payload,
})

export const clearCartProducts = () => ({
  type: CartActionTypes.CLEAR_CART_PRODUCTS,
})
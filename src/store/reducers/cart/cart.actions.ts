import Product from "../../../types/product.type";
import CartActionTypes from "./cart-action.types";

export const toggleCart = () => ({
  type: CartActionTypes.TOGGLECART,
})

export const addProduct = (payload: Product) => ({
  type: CartActionTypes.ADDPRODUCT,
  payload
})
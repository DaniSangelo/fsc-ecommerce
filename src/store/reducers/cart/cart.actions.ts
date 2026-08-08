import { UnknownAction } from "redux";
import Product from "../../../types/product.type";
import CartActionTypes from "./cart-action.types";

interface ToggleCartAction extends UnknownAction {
  type: typeof CartActionTypes.TOGGLE_CART,
}

export const toggleCart = (): ToggleCartAction => ({
  type: CartActionTypes.TOGGLE_CART,
})

interface AddProductToCartAction extends UnknownAction {
  type: typeof CartActionTypes.ADD_PRODUCT_TO_CART,
  payload: Product
}

export const addProductToCart = (payload: Product): AddProductToCartAction => ({
  type: CartActionTypes.ADD_PRODUCT_TO_CART,
  payload
})

interface RemoveProductFromCartAction extends UnknownAction {
  type: typeof CartActionTypes.REMOVE_PRODUCT_FROM_CART,
  payload: string
}

export const removeProductFromCart = (payload: string): RemoveProductFromCartAction => ({
  type: CartActionTypes.REMOVE_PRODUCT_FROM_CART,
  payload,
})

interface IncreaseCartProductQtyAction extends UnknownAction {
  type: typeof CartActionTypes.INCREASE_CART_PRODUCT_QTY,
  payload: string
}

export const increaseCartProductQty = (payload: string): IncreaseCartProductQtyAction => ({
  type: CartActionTypes.INCREASE_CART_PRODUCT_QTY,
  payload,
})

interface DecreaseCartProductQtyAction extends UnknownAction {
  type: typeof CartActionTypes.DECREASE_CART_PRODUCT_QTY,
  payload: string
}

export const decreaseCartProductQty = (payload: string): DecreaseCartProductQtyAction => ({
  type: CartActionTypes.DECREASE_CART_PRODUCT_QTY,
  payload,
})

interface ClearCartProductsAction extends UnknownAction {
  type: typeof CartActionTypes.CLEAR_CART_PRODUCTS,
}

export const clearCartProducts = (): ClearCartProductsAction => ({
  type: CartActionTypes.CLEAR_CART_PRODUCTS,
})

export type CartActions = ToggleCartAction | AddProductToCartAction | RemoveProductFromCartAction | IncreaseCartProductQtyAction | DecreaseCartProductQtyAction | ClearCartProductsAction;
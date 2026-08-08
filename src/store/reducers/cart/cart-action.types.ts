const CartActionTypes = {
  TOGGLE_CART: 'cart/toggle' as const,
  ADD_PRODUCT_TO_CART: 'cart/addProduct' as const,
  REMOVE_PRODUCT_FROM_CART: 'cart/removeProduct' as const,
  INCREASE_CART_PRODUCT_QTY: 'cart/increaseProductQty' as const,
  DECREASE_CART_PRODUCT_QTY: 'cart/decreaseProductQty' as const,
  CLEAR_CART_PRODUCTS: 'cart/clearCartProducts' as const,
}

export default CartActionTypes;
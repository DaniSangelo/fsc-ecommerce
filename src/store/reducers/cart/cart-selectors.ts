import { RootState } from "../../store";

export const selectProductsTotalPrice = (state: RootState) => {
  return state.cartReducer.products.reduce((acc, curr) => {
    return acc + curr.price * curr.quantity
  }, 0)
}

export const selectProductsCount = (state: RootState) => {
  return state.cartReducer.products.reduce((acc, item) => acc + item.quantity, 0) ?? 0;
}
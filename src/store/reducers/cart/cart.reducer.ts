import CartProduct from "../../../types/cart.types"
import CartActionTypes from "./cart-action.types"

interface InitialState {
  isVisible: boolean
  products: CartProduct[]
}

const initialState: InitialState = {
  isVisible: false,
  products: []
}

const cartReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case CartActionTypes.TOGGLECART:
      return { ...state, isVisible: !state.isVisible }
    case CartActionTypes.ADDPRODUCT: {
      const product = action.payload;
      const alreadyHasProduct = state.products.some((p) => p.id === product.id)

      if (alreadyHasProduct) {
        return {
          ...state,
          products: state.products.map((prod) =>
            prod.id === product.id
              ? { ...prod, quantity: prod.quantity + 1 }
              : prod
          )
        }
      }

      return { ...state, products: [...state.products, { ...product, quantity: 1 }] }
    }
    default:
      return state
  }
}

export default cartReducer;
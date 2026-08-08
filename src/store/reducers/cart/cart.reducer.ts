import CartProduct from "../../../types/cart.types"
import CartActionTypes from "./cart-action.types"
import { CartActions } from "./cart.actions"

interface InitialState {
  isVisible: boolean
  products: CartProduct[]
}

const initialState: InitialState = {
  isVisible: false,
  products: []
}

const cartReducer = (state = initialState, action: CartActions) => {
  switch (action.type) {
    case CartActionTypes.TOGGLE_CART:
      return { ...state, isVisible: !state.isVisible }
    case CartActionTypes.ADD_PRODUCT_TO_CART: {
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
    case CartActionTypes.REMOVE_PRODUCT_FROM_CART: {
      return {
        ...state,
        products: state.products.filter((prod) => prod.id !== action.payload)
      }
    }
    case CartActionTypes.INCREASE_CART_PRODUCT_QTY:
      return {
        ...state,
        products: state.products.map((prod) => prod.id === action.payload ? { ...prod, quantity: prod.quantity + 1 } : prod)
      }
    case CartActionTypes.DECREASE_CART_PRODUCT_QTY: {
      const products = state.products.map((prod) => prod.id === action.payload ? { ...prod, quantity: prod.quantity - 1 } : prod)
      const productQtyIsZero = state.products.find((prod) => prod.id === action.payload && prod.quantity - 1 <= 0)

      if (productQtyIsZero) {
        return {
          ...state,
          products: state.products.filter((prod) => prod.id !== action.payload)
        }
      }
      return {...state, products}
    }
    case CartActionTypes.CLEAR_CART_PRODUCTS:
      return {
        ...state,
        products: []
      }
    default:
      return state
  }
}

export default cartReducer;
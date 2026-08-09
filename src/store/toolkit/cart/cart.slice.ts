import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import CartProduct from "../../../types/cart.types"
import Product from "../../../types/product.type"

interface InitialState {
  isVisible: boolean
  products: CartProduct[]
}

const initialState: InitialState = {
  isVisible: false,
  products: []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    toggleCart: (state) => {
      state.isVisible = !state.isVisible
    },
    addProductToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const alreadyHasProduct = state.products.some((p) => p.id === product.id)

      if (alreadyHasProduct) {
        state.products = state.products.map((prod) =>
          prod.id === product.id
            ? { ...prod, quantity: prod.quantity + 1 }
            : prod
        )
        return
      }
      state.products = [...state.products, { ...product, quantity: 1 }]
    },
    removeProductFromCart: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter((prod) => prod.id !== action.payload)
    },
    increaseCartProductQty: (state, action: PayloadAction<string>) => {
      state.products = state.products.map((prod) =>
        prod.id === action.payload
          ? { ...prod, quantity: prod.quantity + 1 }
          : prod
      )
    },
    decreaseCartProductQty: (state, action: PayloadAction<string>) => {
      const idx = state.products.findIndex((prod) => prod.id === action.payload)
      if (idx === -1) return

      /*
        JavaScript holds a reference to the specific product object in memory.
        Redux Toolkit's Immer middleware intercepts this reference, allowing 
        direct mutation (e.g., quantity -= 1) while safely handling immutability behind the scenes.
      */
      const product = state.products[idx];

      if (product.quantity <= 1)
        state.products.splice(idx, 1)
      else
        product.quantity -= 1
    },
    clearCartProducts: (state) => {
      state.products = []
    }
  }
})

export const {
  toggleCart,
  addProductToCart,
  removeProductFromCart,
  increaseCartProductQty,
  decreaseCartProductQty,
  clearCartProducts,
} = cartSlice.actions

export default cartSlice.reducer
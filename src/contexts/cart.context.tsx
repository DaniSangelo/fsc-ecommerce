import { createContext, FunctionComponent, ReactNode, useState } from "react";
import CartProduct from "../types/cart.types";
import Product from "../types/product.type";

interface CartContextInterface {
  isVisible: boolean;
  products: CartProduct[]
  toggleCart: () => void;
  addProductToCart: (data: Product) => void;
  totalCart: () => number;
}

export const CartContext = createContext<CartContextInterface>({
  isVisible: false,
  products: [],
  toggleCart: () => { },
  addProductToCart: () => { },
  totalCart: () => 0,
})

interface CartContextProps {
  children?: ReactNode
}

const CartContextProvider: FunctionComponent<CartContextProps> = ({ children }) => {
  const [isVisible, setIsVisilbe] = useState(false);
  const [products, setProducts] = useState<CartProduct[]>([])

  const toggleCart = () => {
    setIsVisilbe((prevState) => !prevState)
  }

  const addProductToCart = (product: Product) => {
    const alreadyHasProduct = products.some((p) => p.id === product.id)
    if (alreadyHasProduct) {
      return setProducts((prevState) =>
        prevState.map((prod) =>
          prod.id === product.id
            ? { ...prod, quantity: prod.quantity + 1 } : prod)
      );
    }

    setProducts((prevState) => [...prevState, { ...product, quantity: 1 }])
  }

  const totalCart = () => {
    return products.reduce((acc, item) => acc + (item.price * item.quantity), 0) ?? 0;
  }

  return (
    <CartContext.Provider value={{ toggleCart, isVisible, products, addProductToCart, totalCart }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContextProvider;
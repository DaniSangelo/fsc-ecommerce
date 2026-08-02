import { createContext, FunctionComponent, ReactNode, useState } from "react";
import CartProduct from "../types/cart.types";

interface CartContextInterface {
  isVisible: boolean;
  products: CartProduct[]
  toggleCart: () => void;
}

export const CartContext = createContext<CartContextInterface>({
  isVisible: false,
  products: [],
  toggleCart: () => { }
})

interface CartContextProps {
  children?: ReactNode
}

const CartContextProvider: FunctionComponent<CartContextProps> = ({ children }) => {
  const [isVisible, setIsVisilbe] = useState(false);
  const [products] = useState<CartProduct[]>([])

  const toggleCart = () => {
    setIsVisilbe((prevState) => !prevState)
  }
  return (
    <CartContext.Provider value={{ toggleCart, isVisible, products }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContextProvider;
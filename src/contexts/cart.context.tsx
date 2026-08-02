import { createContext, FunctionComponent, ReactNode, useState } from "react";
import CartProduct from "../types/cart.types";
import Product from "../types/product.type";

interface CartContextInterface {
  isVisible: boolean;
  products: CartProduct[]
  toggleCart: () => void;
  addProductToCart: (data: Product) => void;
  totalCart: () => number;
  removeProductFromCart: (prodId: string) => void;
  increaseProductQuantity: (prodId: string) => void;
  decreaseProductQuantity: (prodId: string) => void;
}

export const CartContext = createContext<CartContextInterface>({
  isVisible: false,
  products: [],
  toggleCart: () => { },
  addProductToCart: () => { },
  totalCart: () => 0,
  removeProductFromCart: () => { },
  increaseProductQuantity: () => { },
  decreaseProductQuantity: () => { },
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

  const removeProductFromCart = (prodId: string) => {
    setProducts((products) => products.filter((prod) => prod.id !== prodId));
  }

  const increaseProductQuantity = (prodId: string) => {
    setProducts((products) => products.map((prod) => prod.id === prodId ? { ...prod, quantity: prod.quantity + 1 } : prod))
  }

  const decreaseProductQuantity = (prodId: string) => {
    setProducts((products) => products.map((prod) => prod.id === prodId ? { ...prod, quantity: prod.quantity - 1 } : prod))
    const productQtyIsZero = products.find((prod) => prod.id === prodId && prod.quantity - 1 <= 0)

    if (productQtyIsZero) {
      removeProductFromCart(prodId);
    }
  }

  return (
    <CartContext.Provider value={{ toggleCart, isVisible, products, addProductToCart, totalCart, removeProductFromCart, increaseProductQuantity, decreaseProductQuantity }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContextProvider;
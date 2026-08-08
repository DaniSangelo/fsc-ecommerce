import { createContext, FunctionComponent, ReactNode, useEffect, useMemo, useState } from "react";
import CartProduct from "../types/cart.types";
import Product from "../types/product.type";

interface CartContextInterface {
  isVisible: boolean;
  products: CartProduct[]
  productsTotalPrice: number;
  productsCount: number;
  toggleCart: () => void;
  addProductToCart: (data: Product) => void;
  removeProductFromCart: (prodId: string) => void;
  increaseProductQuantity: (prodId: string) => void;
  decreaseProductQuantity: (prodId: string) => void;
  clearProducts: () => void;
}

export const CartContext = createContext<CartContextInterface>({
  isVisible: false,
  products: [],
  productsTotalPrice: 0,
  productsCount: 0,
  toggleCart: () => { },
  addProductToCart: () => { },
  removeProductFromCart: () => { },
  increaseProductQuantity: () => { },
  decreaseProductQuantity: () => { },
  clearProducts: () => { },
})

interface CartContextProps {
  children?: ReactNode
}

const CartContextProvider: FunctionComponent<CartContextProps> = ({ children }) => {
  const [isVisible, setIsVisilbe] = useState(false);
  const [products, setProducts] = useState<CartProduct[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem('cartProducts');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('cartProducts', JSON.stringify(products))
  }, [products])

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

  const productsTotalPrice = useMemo(() => {
    return products.reduce((acc, item) => acc + (item.price * item.quantity), 0) ?? 0;
  }, [products])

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

  const clearProducts = () => {
    setProducts([])
  }

  const productsCount = useMemo(() => {
    return products.reduce((acc, item) => acc + item.quantity, 0) ?? 0;
  }, [products])

  return (
    <CartContext.Provider value={{ toggleCart, isVisible, products, addProductToCart, productsTotalPrice, removeProductFromCart, increaseProductQuantity, decreaseProductQuantity, productsCount, clearProducts }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContextProvider;
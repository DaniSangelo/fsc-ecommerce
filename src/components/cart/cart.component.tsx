import { FunctionComponent, useContext } from "react";
import { CartContainer, CartContent, CartEscapeArea, CartTitle, CartTotal } from "./cart.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsCartCheck } from 'react-icons/bs'
import { CartContext } from "../../contexts/cart.context";
import CartItem from "../cart-item/cart-item.component";
import { formatCurrency } from "../../utils/formatter";

const CartCheck = BsCartCheck as React.ComponentType<{ size?: number }>;

const Cart: FunctionComponent = () => {
  const { isVisible, toggleCart, products, totalCart } = useContext(CartContext)

  const showTotalCartFormatted = () => {
    const total = totalCart();
    return formatCurrency(total)
  }

  return (
    <CartContainer isVisible={isVisible}>
      <CartEscapeArea onClick={toggleCart} />
      <CartContent>
        <CartTitle> Seu carrinho </CartTitle>
        {products.map((product) => {
          return <CartItem key={product.id} product={product} />
        })}
        <CartTotal>Total: {showTotalCartFormatted()} </CartTotal>
        <CustomButton startIcon={<CartCheck />}> Ir para o checkout </CustomButton>
      </CartContent>
    </CartContainer>
  );
}

export default Cart;
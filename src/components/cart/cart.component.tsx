import { FunctionComponent, useContext } from "react";
import { CartContainer, CartContent, CartEscapeArea, CartTitle, CartTotal } from "./cart.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsCartCheck } from 'react-icons/bs'
import { CartContext } from "../../contexts/cart.context";

const CartCheck = BsCartCheck as React.ComponentType<{ size?: number }>;

const Cart: FunctionComponent = () => {
  const { isVisible, toggleCart } = useContext(CartContext)

  return (
    <CartContainer isVisible={isVisible}>
      <CartEscapeArea onClick={toggleCart} />
      <CartContent>
        <CartTitle> Seu carrinho </CartTitle>
        {/* produtos */}
        <CartTotal>Total: R$ 920,00</CartTotal>
        <CustomButton startIcon={<CartCheck />}> Ir para o checkout </CustomButton>
      </CartContent>
    </CartContainer>
  );
}

export default Cart;
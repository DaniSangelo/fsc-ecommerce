import { FunctionComponent, useContext } from "react";
import { CartContainer, CartContent, CartEscapeArea, CartTitle, CartTotal } from "./cart.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsCartCheck } from 'react-icons/bs'
import { CartContext } from "../../contexts/cart.context";
import CartItem from "../cart-item/cart-item.component";
import { formatCurrency } from "../../utils/formatter";
import { useNavigate } from "react-router-dom";

const CartCheck = BsCartCheck as React.ComponentType<{ size?: number }>;

const Cart: FunctionComponent = () => {
  const { isVisible, toggleCart, products, productsTotalPrice, productsCount } = useContext(CartContext)
  const navigate = useNavigate()

  const showTotalCartFormatted = () => {
    return formatCurrency(productsTotalPrice)
  }

  const goToCheckoutClick = () => {
    navigate('/checkout');
    toggleCart();
  }

  return (
    <CartContainer isVisible={isVisible}>
      <CartEscapeArea onClick={toggleCart} />
      <CartContent>
        <CartTitle> Seu carrinho </CartTitle>
        {products.map((product) => {
          return <CartItem key={product.id} product={product} />
        })}
        {
          productsCount > 0 && (
            <>
              <CartTotal>Total: {showTotalCartFormatted()} </CartTotal>
              <CustomButton startIcon={<CartCheck />} onClick={goToCheckoutClick}> Ir para o checkout </CustomButton>
            </>
          )
        }
        {productsCount === 0 && <p>Seu carrinho está vazio!</p>}
      </CartContent>
    </CartContainer>
  );
}

export default Cart;
import { FunctionComponent } from "react";
import { CartContainer, CartContent, CartEscapeArea, CartTitle, CartTotal } from "./cart.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsCartCheck } from 'react-icons/bs'
import CartItem from "../cart-item/cart-item.component";
import { formatCurrency } from "../../utils/formatter";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/redux.hooks";
import { useDispatch } from "react-redux";
import { toggleCart } from "../../store/reducers/cart/cart.actions";
import { selectProductsCount, selectProductsTotalPrice } from "../../store/reducers/cart/cart-selectors";

const CartCheck = BsCartCheck as React.ComponentType<{ size?: number }>;

const Cart: FunctionComponent = () => {
  const { products, isVisible } = useAppSelector(state => state.cartReducer)
  const productsTotalPrice = useAppSelector(selectProductsTotalPrice);
  const productsCount = useAppSelector(selectProductsCount);

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const showTotalCartFormatted = () => {
    return formatCurrency(productsTotalPrice)
  }

  const goToCheckoutClick = () => {
    navigate('/checkout');
    dispatch(toggleCart());
  }

  const handleToggleCartEscapeArea = () => {
    dispatch(toggleCart());
  }

  return (
    <CartContainer isVisible={isVisible}>
      <CartEscapeArea onClick={handleToggleCartEscapeArea} />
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
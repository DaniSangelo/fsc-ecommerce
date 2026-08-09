import { useState } from "react";
import { CheckoutContainer, CheckoutProducts, CheckoutTitle, CheckoutTotal } from "./checkout.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsBagCheck } from "react-icons/bs";
import CartItem from "../cart-item/cart-item.component";
import { formatCurrency } from "../../utils/formatter";
import axios from "axios";
import Loading from "../loading/loading.component";
import { useAppSelector } from "../../hooks/redux.hooks";
import { selectProductsTotalPrice } from "../../store/toolkit/cart/cart-selectors";

const BsBagCheckIcon = BsBagCheck as React.ComponentType<{ size?: number }>;

const Checkout = () => {
  const { products } = useAppSelector(state => state.cartReducer)
  const productsTotalPrice = useAppSelector(selectProductsTotalPrice)

  const [isLoading, setIsLoading] = useState(false)
  const handleFinishPurchaseClick = async () => {
    try {
      setIsLoading(true)
      const { data } = await axios.post(`${process.env.REACT_APP_API_URL!}/create-checkout-session`, {
        products
      })

      window.location.href = data.url;
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <>
      <CheckoutContainer>
        {isLoading && <Loading />}
        <CheckoutTitle> Checkout </CheckoutTitle>

        {products.length > 0 ? (
          <>
            <CheckoutProducts>
              {products.map((item) => {
                return <CartItem key={item.id} product={item} />
              })}
            </CheckoutProducts>
            <CheckoutTotal>Total: {formatCurrency(productsTotalPrice)} </CheckoutTotal>
            <CustomButton startIcon={<BsBagCheckIcon />} onClick={handleFinishPurchaseClick}>Finalizar compra</CustomButton>
          </>
        ) : <p>Seu carrinho está vazio</p>}
      </CheckoutContainer>
    </>
  );
}

export default Checkout;
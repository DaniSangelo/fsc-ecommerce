import { useContext } from "react";
import { CartContext } from "../../contexts/cart.context";
import { CheckoutContainer, CheckoutProducts, CheckoutTitle, CheckoutTotal } from "./checkout.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsBagCheck } from "react-icons/bs";
import CartItem from "../cart-item/cart-item.component";
import { formatCurrency } from "../../utils/formatter";

const BsBagCheckIcon = BsBagCheck as React.ComponentType<{ size?: number }>;

const Checkout = () => {
  const { products, productsTotalPrice } = useContext(CartContext)

  return (
    <>
      <CheckoutContainer>
        <CheckoutTitle> Checkout </CheckoutTitle>

        {products.length > 0 ? (
          <>
            <CheckoutProducts>
              {products.map((item) => {
                return <CartItem key={item.id} product={item} />
              })}
            </CheckoutProducts>
            <CheckoutTotal>Total: {formatCurrency(productsTotalPrice)} </CheckoutTotal>
            <CustomButton startIcon={<BsBagCheckIcon />} />
          </>
        ) : <p>Seu carrinho está vazio</p>}
      </CheckoutContainer>
    </>
  );
}

export default Checkout;
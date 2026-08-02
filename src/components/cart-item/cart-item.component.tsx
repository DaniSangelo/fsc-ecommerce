import { FunctionComponent, useContext } from "react";
import { CartItemContainer, CartItemImage, CartItemInfo, CartItemQuantity, RemoveButton } from "./cart-item.styles";
import CartProduct from "../../types/cart.types";
import { AiOutlinePlus, AiOutlineMinus, AiOutlineClose } from 'react-icons/ai'
import { CartContext } from "../../contexts/cart.context";

interface CartItemProp {
  product: CartProduct
}

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };
const OutlinePlusIcon = AiOutlinePlus as React.ComponentType<IconProps>;
const OutlineMinusIcon = AiOutlineMinus as React.ComponentType<IconProps>;
const OutlineCloseIcon = AiOutlineClose as React.ComponentType<IconProps>;

const CartItem: FunctionComponent<CartItemProp> = ({ product }) => {
  const { removeProductFromCart, increaseProductQuantity, decreaseProductQuantity } = useContext(CartContext)

  const handleRemoveItemClick = () => {
    removeProductFromCart(product.id)
  }

  const handleIncreaseItemQuantityClick = () => {
    increaseProductQuantity(product.id);
  }

  const handleDecreaseItemQuantityClick = () => {
    decreaseProductQuantity(product.id);
  }

  return (
    <CartItemContainer>
      <CartItemImage imageUrl={product.imageUrl} />

      <CartItemInfo>
        <p>{product.name}</p>
        <p>R$ {product.price}</p>
        <CartItemQuantity>
          <OutlineMinusIcon onClick={handleDecreaseItemQuantityClick} size={20} />
          <p>{product.quantity}</p>
          <OutlinePlusIcon onClick={handleIncreaseItemQuantityClick} size={20} />
        </CartItemQuantity>
      </CartItemInfo>
      <RemoveButton onClick={handleRemoveItemClick}>
        <OutlineCloseIcon size={25} />
      </RemoveButton>
    </CartItemContainer>
  );
}

export default CartItem;
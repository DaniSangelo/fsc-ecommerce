import { FunctionComponent, useContext } from "react";
import { CartItemContainer, CartItemImage, CartItemInfo, CartItemQuantity, RemoveButton } from "./cart-item.styles";
import CartProduct from "../../types/cart.types";
import { AiOutlinePlus, AiOutlineMinus, AiOutlineClose } from 'react-icons/ai'
import { CartContext } from "../../contexts/cart.context";

interface CartItemProp {
  product: CartProduct
}

const OutlinePlusIcon = AiOutlinePlus as React.ComponentType<{ size?: number }>;
const OutlineMinusIcon = AiOutlineMinus as React.ComponentType<{ size?: number }>;
const OutlineCloseIcon = AiOutlineClose as React.ComponentType<{ size?: number }>;

const CartItem: FunctionComponent<CartItemProp> = ({ product }) => {
  const { removeProductFromCart } = useContext(CartContext)

  const handleRemoveItemClick = () => {
    removeProductFromCart(product.id)
  }

  return (
    <CartItemContainer>
      <CartItemImage imageUrl={product.imageUrl} />

      <CartItemInfo>
        <p>{product.name}</p>
        <p>R$ {product.price}</p>
        <CartItemQuantity>
          <OutlineMinusIcon />
          <p>{product.quantity}</p>
          <OutlinePlusIcon />
        </CartItemQuantity>
      </CartItemInfo>
      <RemoveButton onClick={handleRemoveItemClick}>
        <OutlineCloseIcon size={25} />
      </RemoveButton>
    </CartItemContainer>
  );
}

export default CartItem;
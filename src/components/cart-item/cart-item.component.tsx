import { FunctionComponent } from "react";
import { CartItemContainer, CartItemImage, CartItemInfo, CartItemQuantity, RemoveButton } from "./cart-item.styles";
import CartProduct from "../../types/cart.types";
import { AiOutlinePlus, AiOutlineMinus, AiOutlineClose } from 'react-icons/ai'
import { useDispatch } from "react-redux";
import { decreaseCartProductQty, increaseCartProductQty, removeProductFromCart } from "../../store/reducers/cart/cart.actions";

interface CartItemProp {
  product: CartProduct
}

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };
const OutlinePlusIcon = AiOutlinePlus as React.ComponentType<IconProps>;
const OutlineMinusIcon = AiOutlineMinus as React.ComponentType<IconProps>;
const OutlineCloseIcon = AiOutlineClose as React.ComponentType<IconProps>;

const CartItem: FunctionComponent<CartItemProp> = ({ product }) => {
  const dispatch = useDispatch();

  const handleRemoveItemClick = () => {
    dispatch(removeProductFromCart(product.id))
  }

  const handleIncreaseItemQuantityClick = () => {
    dispatch(increaseCartProductQty(product.id));
  }

  const handleDecreaseItemQuantityClick = () => {
    dispatch(decreaseCartProductQty(product.id));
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
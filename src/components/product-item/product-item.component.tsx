import { FunctionComponent } from "react";
import Product from "../../types/product.type";
import { ProductContainer, ProductImage, ProductInfo } from "./product-item.styles";
import CustomButton from "../custom-button/custom-button.component";
import { BsCartPlus } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { addProductToCart } from "../../store/reducers/cart/cart.actions";
interface ProductItemProps {
  product: Product
}

const CartPlus = BsCartPlus as React.ComponentType<{ size?: number }>;

const ProductItem: FunctionComponent<ProductItemProps> = ({ product }) => {
  const dispatch = useDispatch()

  const handleAddToCartClick = () => {
    dispatch(addProductToCart(product))
  }

  return (
    <ProductContainer>
      <ProductImage imageUrl={product.imageUrl}>
        <CustomButton startIcon={<CartPlus />} onClick={handleAddToCartClick}> Adicionar ao carrinho </CustomButton>
      </ProductImage>
      <ProductInfo>
        <p> {product.name} </p>
        <p> R$ {product.price} </p>
      </ProductInfo>
    </ProductContainer>
  );
}

export default ProductItem;
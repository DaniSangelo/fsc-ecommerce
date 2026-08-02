import { FunctionComponent, ReactNode } from "react";
import Category from "../../types/category.type";
import { CategoryContainer, CategoryTitle, ProductsContainer } from "./category-overview.styles";
import ProductItem from "../product-item/product-item.component";

interface CategoryOverviewProps {
  category: Category
  children?: ReactNode
}

const CategoryOverview: FunctionComponent<CategoryOverviewProps> = ({ category, }) => {
  return (
    <CategoryContainer>
      <CategoryTitle>
        {category.displayName}
      </CategoryTitle>
      <ProductsContainer>
        {category.products?.slice(0, 4).map((product) => {
          return <ProductItem key={product.id} product={product} />
        })}
      </ProductsContainer>
    </CategoryContainer>
  );
}

export default CategoryOverview;
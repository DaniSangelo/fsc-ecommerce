import { FunctionComponent, ReactNode } from "react";
import Category from "../../types/category.type";
import { CategoryContainer, CategoryTitle, ProductsContainer } from "./category-overview.styles";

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
      <ProductsContainer></ProductsContainer>
    </CategoryContainer>
  );
}

export default CategoryOverview;
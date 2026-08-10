import { FunctionComponent } from "react";
import Category from "../../types/category.type";
import { CategoryItemContainer, CategoryName } from "./category-item.styles";
import { useNavigate } from "react-router-dom";

interface CategoryItemProps {
  category: Category
}

const CategoryItem: FunctionComponent<CategoryItemProps> = ({ category }) => {
  const navigate = useNavigate()

  const handleCategoryItemClick = (id: string) => {
    navigate(`/category/${id}`)
  }

  return (
    <CategoryItemContainer $backgroundImage={category.imageUrl}>
      <CategoryName onClick={() => handleCategoryItemClick(category.id)}>
        <p>{category.displayName}</p>
        <p>Explorar</p>
      </CategoryName>
    </CategoryItemContainer>
  );
}

export default CategoryItem;

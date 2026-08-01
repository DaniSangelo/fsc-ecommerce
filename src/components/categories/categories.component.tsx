import { useContext, useEffect } from 'react';
import CategoryItem from '../category-item/category-item.component';
import { CategoriesContainer, CategoriesContent } from './category.styles';
import { CategoryContext } from '../../contexts/category.context';
import Loading from "../../components/loading/loading.component";

const Categories = () => {
  const { categories, fetchCategories } = useContext(CategoryContext)
  const { isLoading: isCategoriesLoading } = useContext(CategoryContext)

  useEffect(() => {
    fetchCategories()
  }, [])
  return (
    <CategoriesContainer>
      {isCategoriesLoading ?? <Loading />}

      <CategoriesContent>
        {categories.map((category) => {
          return <div key={category.id}>
            <CategoryItem category={category} />
          </div>
        })}
      </CategoriesContent>
    </CategoriesContainer>
  );
}

export default Categories;
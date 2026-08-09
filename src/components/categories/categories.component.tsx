import { useEffect } from 'react';
import CategoryItem from '../category-item/category-item.component';
import { CategoriesContainer, CategoriesContent } from './categories.styles';
import Loading from "../../components/loading/loading.component";
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../../hooks/redux.hooks';
import { fetchCategories } from '../../store/toolkit/category/category.slice';

const Categories = () => {
  const { isLoading: isCategoriesLoading, categories } = useAppSelector((rootReducer) => rootReducer.categoryReducer)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchCategories() as any)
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
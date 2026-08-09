import { useEffect } from "react";
import { Container } from "./categories-overview.styles";
import CategoryOverview from "../category-overview/category-overview.component";
import Loading from "../loading/loading.component";
import { useAppSelector } from "../../hooks/redux.hooks";
import { useDispatch } from "react-redux";
import { fetchCategories } from "../../store/toolkit/category/category.slice";

const CategoriesOverview = () => {
  const { categories, isLoading } = useAppSelector((rootReducer) => rootReducer.categoryReducer)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchCategories() as any)
  }, [])

  if (isLoading) return <Loading />

  return (
    <Container>
      {categories.map((category) => {
        return <CategoryOverview key={category.id} category={category} />
      })}
    </Container>
  );
}

export default CategoriesOverview;
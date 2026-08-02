import { useContext, useEffect } from "react";
import { Container } from "./categories-overview.styles";
import { CategoryContext } from "../../contexts/category.context";
import CategoryOverview from "../category-overview/category-overview.component";
import Loading from "../loading/loading.component";

const CategoriesOverview = () => {
  const { categories, fetchCategories, isLoading } = useContext(CategoryContext)

  useEffect(() => {
    fetchCategories()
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
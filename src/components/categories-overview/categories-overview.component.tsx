import { useContext, useEffect } from "react";
import { Container } from "./categories-overview.styles";
import { CategoryContext } from "../../contexts/category.context";

const CategoriesOverview = () => {
  const { categories, fetchCategories} = useContext(CategoryContext)

  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <Container>
      {categories.map((category) => {
        return <p key={category.id}> {category.name} </p>
      })}
    </Container>
  );
}

export default CategoriesOverview;
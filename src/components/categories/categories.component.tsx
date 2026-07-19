import React, { useEffect } from 'react';
import Category from '../../types/category.type';
import CategoryItem from '../category-item/category-item.component';
import { CategoriesContainer, CategoriesContent } from './category.styles';

const Categories = () => {
  const [categories, setCategories] = React.useState<Category[]>([]);
  console.log({ categories })
  const fetchCategories = async () => {
    try {
      const data: Category[] = [
        {
          "id": "44ec5e72-9c62-4f64-9b03-c4357b12a31c",
          "name": "hats",
          "displayName": "Hats",
          "imageUrl": "https://images.unsplash.com/photo-1533055640609-24b498dfd74c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": "ae835da0-3892-4c0d-aebc-5853bd06f27f",
          "name": "tenis",
          "displayName": "Sneakers",
          "imageUrl": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=698&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": "d454451d-d24f-44fb-a167-1f0d43ca990c",
          "name": "jackets",
          "displayName": "Jackets",
          "imageUrl": "https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": "42da749c-bfb2-47a1-817e-64b8c670336c",
          "name": "female",
          "displayName": "Women",
          "imageUrl": "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": "9bac512a-5fa1-4ea9-8bc3-090bfff75d1b",
          "name": "male",
          "displayName": "Men",
          "imageUrl": "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        }
      ]
      setCategories(data)
    } catch (err) {
      console.log({ err })
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])
  return (
    <CategoriesContainer>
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
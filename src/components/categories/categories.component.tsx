import React, { useEffect } from 'react';
import Category from '../../types/category.type';
import CategoryItem from '../category-item/category-item.component';
import { CategoriesContainer, CategoriesContent } from './category.styles';
import { getDocs, collection } from 'firebase/firestore'
import { db } from '../../config/firebase.config';
import { categoryConverter } from '../../mapper/firestore.converter';

const Categories = () => {
  const [categories, setCategories] = React.useState<Category[]>([]);
  console.log({ categories })
  const fetchCategories = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'categories').withConverter(categoryConverter));
      const categoriesFromFirestore: Category[] = [];

      querySnapshot.forEach((doc) => {
        categoriesFromFirestore.push(doc.data())
      })
      setCategories(categoriesFromFirestore)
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
import { createContext, FunctionComponent, ReactNode, useState } from "react";
import Category from "../types/category.type";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase.config";
import { categoryConverter } from "../mapper/firestore.converter";

interface CategoryContextProps {
  children?: ReactNode
}

interface CategoryContextInterface {
  categories: Category[]
  fetchCategories: () => Promise<void>
  isLoading: boolean
}

export const CategoryContext = createContext<CategoryContextInterface>({
  categories: [],
  fetchCategories: () => Promise.resolve(),
  isLoading: false
})

const CategoryContextProvider: FunctionComponent<CategoryContextProps> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setIsLoading(true)
      const querySnapshot = await getDocs(collection(db, 'categories').withConverter(categoryConverter));
      const categoriesFromFirestore: Category[] = [];

      querySnapshot.forEach((doc) => {
        categoriesFromFirestore.push(doc.data())
      })
      setCategories(categoriesFromFirestore)
    } catch (err) {
      console.log({ err })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <CategoryContext.Provider value={{ categories, fetchCategories, isLoading }}>
      {children}
    </CategoryContext.Provider>
  )
}

export default CategoryContextProvider;
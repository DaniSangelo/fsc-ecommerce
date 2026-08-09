import { Dispatch } from "redux";
import CategoryActionTypes from "./category-action.types";
import { collection, getDocs } from "firebase/firestore";
import { categoryConverter } from "../../../mapper/firestore.converter";
import Category from "../../../types/category.type";
import { db } from "../../../config/firebase.config";

export const fetchCategories = () => {
  return async (dispatch: Dispatch) => {
    dispatch({ type: CategoryActionTypes.FETCH_CATEGORY_START })
    try {

      const querySnapshot = await getDocs(collection(db, 'categories').withConverter(categoryConverter));
      const categoriesFromFirestore: Category[] = [];

      querySnapshot.forEach((doc) => {
        categoriesFromFirestore.push(doc.data())
      })
      dispatch({ type: CategoryActionTypes.FETCH_CATEGORY_SUCCESS, payload: categoriesFromFirestore})
    } catch (err) {
      console.log({ err })
      dispatch({ type: CategoryActionTypes.FETCH_CATEGORY_ERROR })
    }
  }
}
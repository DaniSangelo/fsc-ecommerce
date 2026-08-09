import Category from "../../../types/category.type"
import CategoryActionTypes from "./category-action.types"

interface InitialState {
  categories: Category[],
  isLoading: boolean,
}

const initialState: InitialState = {
  categories: [],
  isLoading: false,
}

const categoryReducer = (state = initialState, action: any): InitialState => {
  switch (action.type) {
    case CategoryActionTypes.FETCH_CATEGORY_START:
      return { ...state, isLoading: true }
    case CategoryActionTypes.FETCH_CATEGORY_SUCCESS:
      return { ...state, isLoading: false, categories: action.payload }
    case CategoryActionTypes.FETCH_CATEGORY_ERROR:
      return { ...state, isLoading: false }
    default:
      return state
  }
}

export default categoryReducer;
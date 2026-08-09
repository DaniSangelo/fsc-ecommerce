import { combineReducers } from 'redux'
import userReducer from './reducers/user/user.reducer';
import cartReducer from './reducers/cart/cart.reducer';
import categoryReducer from './reducers/category/category.reduces';

const rootReducer = combineReducers({
  userReducer,
  cartReducer,
  categoryReducer,
})

export default rootReducer;
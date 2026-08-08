import { createStore, applyMiddleware, Action } from 'redux'
import rootReducer from './root-reducer'
import logger from 'redux-logger';

export type RootState = ReturnType<typeof rootReducer>;
const store = createStore<RootState, Action, any, any>(rootReducer, applyMiddleware(logger))

export default store;
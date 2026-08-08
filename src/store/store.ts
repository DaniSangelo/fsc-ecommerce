import { createStore, applyMiddleware } from 'redux'
import rootReducer from './root-reducer'
import logger from 'redux-logger';

export type RootState = ReturnType<typeof rootReducer>
const store = createStore(rootReducer, undefined, applyMiddleware(logger))
export type AppDispatch = typeof store.dispatch

export default store;

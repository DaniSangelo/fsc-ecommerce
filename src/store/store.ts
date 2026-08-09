import { createStore, applyMiddleware } from 'redux'
import rootReducer from './root-reducer'
import logger from 'redux-logger';

// @ts-expect-error has no support for typescript
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web
// @ts-expect-error has no support for typescript
import persistReducer from 'redux-persist/es/persistReducer';
// @ts-expect-error has no support for typescript
import persistStore from 'redux-persist/es/persistStore'
import { thunk } from 'redux-thunk';

const persistConfig = {
  key: 'root',
  storage,
  whiteList: ['cartReducer']
}

const persistedRootReducer: typeof rootReducer = persistReducer(persistConfig, rootReducer)

export type RootState = ReturnType<typeof rootReducer>
export const store = createStore(persistedRootReducer, undefined, applyMiddleware(thunk, logger))
export const persistedStore = persistStore(store)
export type AppDispatch = typeof store.dispatch

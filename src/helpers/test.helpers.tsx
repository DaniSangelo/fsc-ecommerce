import { configureStore } from "@reduxjs/toolkit";
import React from "react";
import rootReducer from "../store/root-reducer";
import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import { RootState } from "../store/store";

export const renderWithRedux = (component: React.ReactElement, {
  preloadedState = {},
  store = configureStore({
    reducer: rootReducer,
    preloadedState
  }),
  ...renderOptions
}: {
  preloadedState?: Partial<RootState>
  store?: any
}
) => {
  const Wrapper = ({ children }: { children?: React.ReactNode }) => (
    <Provider store={store}>
      {children}
    </Provider>
  )

  return render(component, { wrapper: Wrapper, ...renderOptions })
}
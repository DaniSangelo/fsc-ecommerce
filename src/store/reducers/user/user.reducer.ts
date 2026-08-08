import type { Reducer, UnknownAction } from "redux";
import User from "../../../types/user.type";
import UserActionTypes from "./user-action.types";
import { UserActions } from "./user.actions";

interface InitialState {
  currentUser: User | null,
  isAuthenticated: boolean
}

const initialState: InitialState = {
  currentUser: null,
  isAuthenticated: false
}

const isUserAction = (action: UnknownAction): action is UserActions => (
  action.type === UserActionTypes.LOGIN || action.type === UserActionTypes.LOGOUT
)

const userReducer: Reducer<InitialState> = (state = initialState, action) => {
  if (!isUserAction(action)) return state

  switch (action.type) {
    case UserActionTypes.LOGIN:
      return { ...state, currentUser: action.payload, isAuthenticated: true }
    case UserActionTypes.LOGOUT:
      return { ...state, currentUser: null, isAuthenticated: false }
    default:
      return state
  }
}

export default userReducer;

import User from "../../../types/user.type";
import type { UnknownAction } from "redux";
import UserActionTypes from "./user-action.types";

interface LoginUserAction extends UnknownAction {
  type: typeof UserActionTypes.LOGIN,
  payload: User,
}

interface LogoutUserAction extends UnknownAction {
  type: typeof UserActionTypes.LOGOUT,
}

export const loginUser = (payload: User): LoginUserAction => ({
  type: UserActionTypes.LOGIN,
  payload,
})

export const logoutUser = (): LogoutUserAction => ({
  type: UserActionTypes.LOGOUT,
})

export type UserActions = LoginUserAction | LogoutUserAction;

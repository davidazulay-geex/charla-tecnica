import { createContext } from "react";

export const AuthContext = createContext();

export const initialState = {
  user: null,
  token: null,
  loading: true,
};

export const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
      };
    case "LOGOUT":
      return {
        ...state,
        user: null,
        token: null,
      };
    case "STOP_LOADING":
      return { ...state, loading: false };

    default:
      return state;
  }
};

import { useReducer, useEffect } from "react";
import { authReducer, initialState } from "../context/AuthContext";
import { AuthContext } from "../context/AuthContext";

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Recuperar sesión de localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      dispatch({
        type: "LOGIN",
        payload: {
          user: JSON.parse(savedUser),
          token: savedToken,
        },
      });
    }

    dispatch({ type: "STOP_LOADING" });
  }, []);

  const login = (user, token) => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);

    dispatch({
      type: "LOGIN",
      payload: { user, token },
    });
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

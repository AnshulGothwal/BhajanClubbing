import { useMemo, useState } from "react";
import { loginUser, registerUser } from "../services/api";
import AuthContext from "./auth-context";
const TOKEN_KEY = "bhajanclub_token";
const USER_KEY = "bhajanclub_user";

function getStoredUser() {
  try {
    const storedUser = sessionStorage.getItem(USER_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    sessionStorage.removeItem(USER_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(getStoredUser);

  async function login(credentials) {
    const result = await loginUser(credentials);
    sessionStorage.setItem(TOKEN_KEY, result.token);
    sessionStorage.setItem(USER_KEY, JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }

  async function register(userDetails) {
    await registerUser(userDetails);
    return login({
      email: userDetails.email,
      password: userDetails.password,
    });
  }

  function updateUser(updates) {
    setUser((currentUser) => {
      if (!currentUser) return currentUser;
      const nextUser = { ...currentUser, ...updates };
      sessionStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      return nextUser;
    });
  }

  function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({ token, user, login, register, updateUser, logout }),
    [token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

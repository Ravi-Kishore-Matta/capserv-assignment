import { createContext, useState } from "react";
import { setLocalData, removeLocalData } from "../utils/storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  const login = (user) => {
    setCurrentUser(user);
    setLocalData("currentUser", user);
  };

  const logout = () => {
    setCurrentUser(null);
    removeLocalData("currentUser");
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

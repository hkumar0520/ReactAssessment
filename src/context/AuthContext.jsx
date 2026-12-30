import { createContext, useEffect, useState } from "react";
import authService from "../services/AuthService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setCurrentUser(authService.getCurrentUser());
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    const user = await authService.login(email, password);
    setCurrentUser(user);
    return user;
  };

  const logout = async () => {
    await authService.logout();
    setCurrentUser(null);
  };

  const updateProfile = async (updates) => {
    if (!currentUser) throw new Error("Sign in before updating your profile.");
    const user = await authService.updateProfile({ ...currentUser, ...updates });
    setCurrentUser(user);
    return user;
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isLoading,
      login,
      logout,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

import { createContext, useContext, useState, type ReactNode } from "react";
import type { User, UserRole } from "../data/seedData";
import { useData } from "./DataContext";

interface AuthContextType {
  currentUser: User | null;
  login: (email: string) => boolean;
  loginAs: (role: UserRole, index?: number) => void;
  loginAsUser: (user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const defaultAuthContext: AuthContextType = {
  currentUser: null,
  login: () => false,
  loginAs: () => {},
  loginAsUser: () => {},
  logout: () => {},
  isAuthenticated: false,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const { users } = useData(); // Live users from DataContext
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Login by email — searches the LIVE users list (includes dynamically created users)
  const login = (email: string): boolean => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  // Login as role by index — uses LIVE users list
  const loginAs = (role: UserRole, index = 0) => {
    const roleUsers = users.filter((u) => u.role === role);
    if (roleUsers[index]) {
      setCurrentUser(roleUsers[index]);
    }
  };

  // Login directly as a specific user object
  const loginAsUser = (user: User) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        loginAs,
        loginAsUser,
        logout,
        isAuthenticated: !!currentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  return context || defaultAuthContext;
}

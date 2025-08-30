import { createContext, useContext, useState } from "react";

// Create a context for authentication
const AuthContext = createContext();

// Provider component to wrap the app
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Simple login function (demo only)
  const login = (username, password) => {
    if (username === "admin" && password === "1234") {
      setUser({ username });
      return true;
    }
    return false;
  };

  // Logout function
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for easy access to auth context
export function useAuth() {
  return useContext(AuthContext);
}

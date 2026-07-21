import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  
  const [user, setUser] = useState(null);

  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  
  const login = (email, password) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!foundUser) {
      return false;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(foundUser)
    );

    setUser(foundUser);
    setIsLoggedIn(true);

    return true;
  };

  
  const signup = (name, email, password) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    
    const emailExists = users.find(
      (user) => user.email === email
    );

    if (emailExists) {
      return {
        success: false,
        message: "Email already exists",
      };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    return {
      success: true,
      message: "Account created successfully",
    };
  };

  const logout = () => {
    localStorage.removeItem("currentUser");

    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
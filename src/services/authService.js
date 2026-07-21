const USER = {
  email: "admin@gmail.com",
  password: "admin123",
  name: "Admin",
};

export const login = (email, password) => {
  if (email === USER.email && password === USER.password) {
    const user = {
      name: USER.name,
      email: USER.email,
    };

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", JSON.stringify(user));

    return {
      success: true,
      user,
    };
  }

  return {
    success: false,
    message: "Invalid email or password",
  };
};

export const logout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};
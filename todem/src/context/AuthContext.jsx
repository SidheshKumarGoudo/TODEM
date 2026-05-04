import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const DEMO_ACCOUNTS = {
  "parent@todem.com": { password: "todem123", name: "Demo Parent" },
  "admin@todem.com": { password: "admin123", name: "Admin" },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("todem_user"));
    } catch {
      return null;
    }
  });

  const [activeChild, setActiveChild] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("todem_child"));
    } catch {
      return null;
    }
  });

  // 📦 GET USERS
  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem("todem_users")) || [];
    } catch {
      return [];
    }
  };

  // 💾 SAVE USERS
  const saveUsers = (users) => {
    localStorage.setItem("todem_users", JSON.stringify(users));
  };

  // 🔐 LOGIN
  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    // ✅ Check demo accounts first
    const demo = DEMO_ACCOUNTS[cleanEmail];
    if (demo && demo.password === password) {
      const u = { email: cleanEmail, name: demo.name };
      setUser(u);
      localStorage.setItem("todem_user", JSON.stringify(u));
      return { success: true };
    }

    // ✅ Check real users
    const users = getUsers();
    const found = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (!found) {
      return { success: false, error: "Invalid email or password" };
    }

    const u = { email: found.email, name: found.name };
    setUser(u);
    localStorage.setItem("todem_user", JSON.stringify(u));

    return { success: true };
  };

  // 🆕 SIGNUP
  const signup = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = getUsers();

    const exists =
      users.find((u) => u.email === cleanEmail) ||
      DEMO_ACCOUNTS[cleanEmail];

    if (exists) {
      return { success: false, error: "User already exists" };
    }

    const newUser = {
      email: cleanEmail,
      password,
      name: cleanEmail.split("@")[0],
      children: [],
    };

    users.push(newUser);
    saveUsers(users);

    const u = { email: newUser.email, name: newUser.name };
    setUser(u);
    localStorage.setItem("todem_user", JSON.stringify(u));

    return { success: true };
  };

  // 🚪 LOGOUT
  const logout = () => {
    setUser(null);
    setActiveChild(null);
    localStorage.removeItem("todem_user");
    localStorage.removeItem("todem_child");
  };

  // 👶 SELECT CHILD
  const selectChild = (child) => {
    setActiveChild(child);
    localStorage.setItem("todem_child", JSON.stringify(child));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        activeChild,
        login,
        signup,
        logout,
        selectChild,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
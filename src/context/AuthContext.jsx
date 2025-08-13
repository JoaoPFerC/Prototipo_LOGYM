import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const login = (email, password, isAdminLogin = false) => {
    if (isAdminLogin && email === 'admin@logym.com' && password === 'admin123') {
      setUser({ email, name: 'Administrador' });
      setIsAdmin(true);
      return true;
    } else if (!isAdminLogin) {
      setUser({ email, name: email.split('@')[0] });
      setIsAdmin(false);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
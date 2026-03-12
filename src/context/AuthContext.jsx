import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  const login = (role) => {
    // Simulate login with different roles
    const mockUser = {
      id: role === 'seller' ? 'seller_001' : 'user_001',
      name: role === 'admin' ? 'Admin User' : role === 'seller' ? 'John Seller' : 'John Doe',
      email: role === 'seller' ? 'seller@example.com' : 'user@example.com',
      role: role,
      sellerId: role === 'seller' ? 'seller_001' : null,
    };
    setUser(mockUser);
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const isAuthenticated = () => {
    return user !== null;
  };

  const hasRole = (requiredRole) => {
    if (!user) return false;
    if (requiredRole === 'seller') {
      return user.role === 'seller' || user.role === 'admin';
    }
    return user.role === requiredRole || user.role === 'admin';
  };

  const isSeller = () => {
    return user?.role === 'seller' || user?.role === 'admin';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
        hasRole,
        isSeller,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


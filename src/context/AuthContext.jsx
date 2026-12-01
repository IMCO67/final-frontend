import { createContext, useContext, useMemo, useState } from 'react';
import { apiFetch } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bic-user'));
    } catch {
      return null;
    }
  });

  const login = async (numero_empleado, password) => {
    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ numero_empleado, password }),
      });

      const session = {
        ...data.empleado,
        employeeNumber: String(data.empleado.numero_empleado),
        name: `${data.empleado.nombre} ${data.empleado.apellido}`,
        role: data.empleado.rol,
      };

      setUser(session);
      localStorage.setItem('bic-user', JSON.stringify(session));
      localStorage.setItem('bic-token', data.token);
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bic-user');
    localStorage.removeItem('bic-token');
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

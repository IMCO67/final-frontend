import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../services/api';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [labels, setLabels] = useState([]);

  const handleAuthError = useCallback((err) => {
    console.error(err);
    if (err.message?.includes('Sesión expirada') || err.message?.includes('Token inválido')) {
      logout();
    }
  }, [logout]);

  const refreshOrders = useCallback(async () => {
    const data = await apiFetch('/pedidos');
    setOrders(data);
  }, []);

  const refreshEmployees = useCallback(async () => {
    if (user?.rol !== 'Administrador') return;
    const data = await apiFetch('/empleados');
    setEmployees(data);
  }, [user]);

  const refreshLabels = useCallback(async () => {
    const data = await apiFetch('/etiquetas');
    setLabels(data);
  }, []);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      setEmployees([]);
      setLabels([]);
      return;
    }
    refreshOrders().catch(handleAuthError);
    refreshLabels().catch(handleAuthError);
    if (user.rol === 'Administrador') {
      refreshEmployees().catch(handleAuthError);
    }
  }, [user, refreshOrders, refreshLabels, refreshEmployees, handleAuthError]);

  const value = useMemo(
    () => ({
      orders,
      setOrders,
      refreshOrders,
      employees,
      setEmployees,
      refreshEmployees,
      labels,
      setLabels,
      refreshLabels,
    }),
    [orders, refreshOrders, employees, refreshEmployees, labels, refreshLabels]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);

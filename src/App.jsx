import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './layout/Dashboard'
import Orders from './pages/Orders'
import Employees from './pages/Employees'
import Labels from './pages/Labels'
import GenerateLabel from './pages/GenerateLabel'
import Reprints from './pages/Reprints'
import Home from './pages/Home'

function Protected({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}
export default function App() {
  const { user } = useAuth()
  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
    <Route path="/" element={<Protected><Dashboard /></Protected>}>
      <Route index element={<Home />} />
      <Route path="pedidos" element={<Protected roles={['Administrador']}><Orders /></Protected>} />
      <Route path="empleados" element={<Protected roles={['Administrador']}><Employees /></Protected>} />
      <Route path="etiquetas" element={<Protected roles={['Administrador']}><Labels /></Protected>} />
      <Route path="generar-etiqueta" element={<Protected roles={['Operador']}><GenerateLabel /></Protected>} />
      <Route path="reimpresiones" element={<Protected roles={['Operador']}><Reprints /></Protected>} />
    </Route>
    <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
  </Routes>
}

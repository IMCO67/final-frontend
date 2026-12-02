import { createContext, useContext, useMemo, useState } from 'react'
import { apiFetch } from '../services/api'
import { auth, googleProvider } from '../firebase'
import { signInWithPopup, signOut } from 'firebase/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bic-user'))
    } catch {
      return null
    }
  })

  
  const login = async (numero_empleado, password) => {
    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ numero_empleado, password }),
      })

      const session = {
        ...data.empleado,
        employeeNumber: String(data.empleado.numero_empleado),
        name: `${data.empleado.nombre} ${data.empleado.apellido}`,
        role: data.empleado.rol,
      }

      setUser(session)
      localStorage.setItem('bic-user', JSON.stringify(session))
      localStorage.setItem('bic-token', data.token)

      return { ok: true }
    } 
    catch (error) {
      console.error('Error en login:', error)

      return {
        ok: false,
        error: error.message || 'Error al iniciar sesión',
      }
    }
  }

  const loginGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const idToken = await result.user.getIdToken()

      const data = await apiFetch('/auth/google', {
        method: 'POST',
        body: JSON.stringify({ idToken }),
      })

      const session = {
        ...data.empleado,
        employeeNumber: String(data.empleado.numero_empleado),
        name: `${data.empleado.nombre} ${data.empleado.apellido}`,
        role: data.empleado.rol,
      }

      setUser(session)
      localStorage.setItem('bic-user', JSON.stringify(session))
      localStorage.setItem('bic-token', data.token)

      return { ok: true }
    } catch (error) {
      return {
        ok: false,
        error: error.message || 'No fue posible iniciar sesión con Google.',
      }
    }
  }

  const logout = async () => {
    setUser(null)
    localStorage.removeItem('bic-user')
    localStorage.removeItem('bic-token')

    try {
      await signOut(auth)
    } catch {
      // La sesión local ya fue cerrada.
    }
  }

  const value = useMemo(
    () => ({ user, login, loginGoogle, logout }),
    [user]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

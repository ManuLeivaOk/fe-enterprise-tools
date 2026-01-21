'use client'

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react'

type Role = 'ADMIN' | 'USER'

interface User {
  name: string
  role: Role
}

interface AuthContextType {
  user: User | null
  isAdmin: boolean
}

// Creamos un valor por defecto para el servidor que coincida con el estado inicial
const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  // Usamos useEffect para hidratar el estado del usuario solo en el cliente
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        console.error('Error parsing user', e)
      }
    } else {
      // Mock inicial para desarrollo
      setUser({ name: 'Alex Rivera', role: 'ADMIN' })
    }
  }, [])

  const isAdmin = user?.role === 'ADMIN'

  return (
    // El Provider envuelve siempre a los hijos,
    // así la estructura HTML es idéntica en Server y Client.
    <AuthContext.Provider value={{ user, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return context
}

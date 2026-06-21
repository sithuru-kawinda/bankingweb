import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('bankUser')
      if (!saved) return null
      const parsed = JSON.parse(saved)
      // Must be an object with a numeric userId — reject old plain-string auth data
      if (!parsed || typeof parsed !== 'object' || !parsed.userId) {
        localStorage.removeItem('bankUser')
        return null
      }
      return parsed
    } catch {
      localStorage.removeItem('bankUser')
      return null
    }
  })

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('bankUser', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('bankUser')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

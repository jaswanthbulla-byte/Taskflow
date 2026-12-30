import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'taskflow.session'
const USERS_KEY = 'taskflow.users'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY))
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  const value = useMemo(
    () => ({
      user,
      signup: ({ name, email, password }) => {
        const users = loadUsers()
        if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
          throw new Error('An account with that email already exists.')
        }
        const newUser = { id: crypto.randomUUID(), name, email, password }
        saveUsers([...users, newUser])
        const session = { id: newUser.id, name: newUser.name, email: newUser.email }
        setUser(session)
        return session
      },
      login: ({ email, password }) => {
        const users = loadUsers()
        const match = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        )
        if (!match) throw new Error('Those credentials don’t match our records.')
        const session = { id: match.id, name: match.name, email: match.email }
        setUser(session)
        return session
      },
      logout: () => setUser(null),
      updateProfile: (patch) => {
        setUser((prev) => {
          const next = { ...prev, ...patch }
          const users = loadUsers().map((u) => (u.id === prev.id ? { ...u, ...patch } : u))
          saveUsers(users)
          return next
        })
      },
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

const STORAGE_USERS = 'vc_users'
const STORAGE_CURRENT = 'vc_currentUser'
const STORAGE_LOGGED = 'vc_loggedInUsers'

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [loggedUsers, setLoggedUsers] = useState([]) // histórico de logins

  useEffect(() => {
    // carregar dados do localStorage
    const storedUsers = JSON.parse(localStorage.getItem(STORAGE_USERS) || '[]')
    const storedCurrent = JSON.parse(localStorage.getItem(STORAGE_CURRENT) || 'null')
    const storedLogged = JSON.parse(localStorage.getItem(STORAGE_LOGGED) || '[]')

    // garantir existência do usuário Admin com senha "123"
    const hasAdmin = storedUsers.some(u => u.username === 'Admin')
    let initialUsers = storedUsers
    if (!hasAdmin) {
      const adminUser = { id: 'admin-1', username: 'Admin', password: '123' }
      initialUsers = [adminUser, ...storedUsers]
      localStorage.setItem(STORAGE_USERS, JSON.stringify(initialUsers))
    }

    setUsers(initialUsers)
    setCurrentUser(storedCurrent)
    setLoggedUsers(storedLogged)
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem(STORAGE_CURRENT, JSON.stringify(currentUser))
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem(STORAGE_LOGGED, JSON.stringify(loggedUsers))
  }, [loggedUsers])

  function register({ username, password }) {
    if (!username || !password) return { ok: false, message: 'Preencha usuário e senha.' }
    if (users.find(u => u.username === username)) return { ok: false, message: 'Usuário já existe.' }
    const novo = { id: Date.now(), username, password }
    setUsers(prev => [...prev, novo])
    return { ok: true }
  }

  function login({ username, password }) {
    const user = users.find(u => u.username === username && u.password === password)
    if (!user) return { ok: false, message: 'Usuário ou senha inválidos.' }
    setCurrentUser({ id: user.id, username: user.username })
    setLoggedUsers(prev => [{ username: user.username, at: new Date().toISOString() }, ...prev])
    return { ok: true }
  }

  function logout() {
    setCurrentUser(null)
  }

  const value = {
    users,
    currentUser,
    loggedUsers,
    register,
    login,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
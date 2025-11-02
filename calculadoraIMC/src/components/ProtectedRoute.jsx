import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, adminOnly = false }) {
  const auth = useAuth()

  if (!auth.currentUser) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && auth.currentUser.username !== 'Admin') {
    // usuário logado mas não é Admin -> negar acesso
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
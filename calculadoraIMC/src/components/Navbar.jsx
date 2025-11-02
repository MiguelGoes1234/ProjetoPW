import { Link, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const auth = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    auth.logout()
    navigate('/')
  }

  const isAdmin = auth.currentUser && auth.currentUser.username === 'Admin'

  return (
    <nav className="navbar navbar-expand-lg navbar-topo" style={{ background: '#3b82f6' }}>
      <div className="container d-flex align-items-center">
        <Link className="navbar-brand fw-bold text-white" to="/" style={{ fontSize: '1.3rem' }}>
          VitaCare
        </Link>
        <ul className="navbar-nav ms-auto flex-row align-items-center">
          <li className="nav-item me-3"><Link className="nav-link text-white" to="/">Home</Link></li>
          <li className="nav-item me-3"><Link className="nav-link text-white" to="/imc">IMC</Link></li>

          {isAdmin && (
            <li className="nav-item me-3">
              <Link className="nav-link text-white" to="/users">Usuários</Link>
            </li>
          )}

          {!auth.currentUser ? (
            <li className="nav-item"><Link className="nav-link text-white fw-bold" to="/login">Login</Link></li>
          ) : (
            <>
              <li className="nav-item me-3"><span className="nav-link text-white">Olá, {auth.currentUser.username}</span></li>
              <li className="nav-item"><button className="btn btn-light btn-sm fw-bold" onClick={handleLogout}>Sair</button></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
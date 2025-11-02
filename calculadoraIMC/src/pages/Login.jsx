import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(null)
  const auth = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const res = auth.login({ username: username.trim(), password })
    if (!res.ok) return setMsg(res.message)
    navigate('/imc')
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      width: '96vw',
      minHeight: '80vh',
      justifyContent: 'center',
      minHeight: 'calc(100vh - 64px)',
      padding: 20
    }}>
      <div style={{ width: 380}}>
        <div
          className="calculadora-container shadow"
          style={{
            background: '#e0f2fe',
            borderRadius: '24px',
            padding: '2rem',
            width: '350px',
            margin: '0 auto'
          }}
        >
            <h2 
                className="tittleLoginEntrar"
                style={{
                    fontSize: '2.5rem',
                    color: '#3b82f6',
                    marginBottom: '24px',
                    fontWeight: 'bold',
                    textAlign: 'center'
                }}>
                Entrar
            </h2>
            <form onSubmit={handleSubmit}>
            <label style={{ color: 'black' }}>Usuário</label>
            <input
                className="form-control mb-2"
                value={username}
                onChange={e => setUsername(e.target.value)}
                style={{ color: 'black' }}
            />
            <label style={{ color: 'black' }}>Senha</label>
            <input
                type="password"
                className="form-control mb-2"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ color: 'black' }}
            />
            {msg && <div className="alert alert-danger">{msg}</div>}
            <button className="btn btn-primary w-100 mb-2" type="submit">Entrar</button>
            </form>

        </div>
        <div className="text-center mt-2">
          <Link to="/register" className="btn btn-link fw-bold">Criar Conta</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(null)
  const auth = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const res = auth.register({ username: username.trim(), password })
    if (!res.ok) return setMsg(res.message)
    setMsg('Conta criada com sucesso. Faça login.')
    setUsername('')
    setPassword('')
    setTimeout(() => navigate('/login'), 800)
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
            className="tittleLoginCadastrar"
            style={{
              fontSize: '2.5rem',
              color: '#3b82f6',
              marginBottom: '24px',
              fontWeight: 'bold',
              textAlign: 'center'
            }}>
                Cadastrar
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
            {msg && (
              <div className={`alert ${msg.includes('sucesso') ? 'alert-success' : 'alert-danger'}`}>
                {msg}
              </div>
            )}
            <button className="btn btn-primary w-100 mb-2" type="submit">
              Criar Conta
            </button>
          </form>
        </div>
        <div className="text-center mt-2">
          <button className="btn btn-link fw-bold" onClick={() => navigate('/login')}>Voltar ao Login</button>
        </div>
      </div>
    </div>
  )
}

export default Register
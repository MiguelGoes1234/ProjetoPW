import { useAuth } from '../context/AuthContext'

function UsersList() {
  const { users, loggedUsers, currentUser } = useAuth()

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
      <div style={{ maxWidth: 900, margin: '32px auto', padding: 20}}>
        <h2>Usuários cadastrados</h2>
        <ul className="list-group mb-4">
          {users.length === 0 && <li className="list-group-item">Nenhum usuário cadastrado.</li>}
          {users.map(u => (
            <li key={u.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{u.username}</span>
              {currentUser && currentUser.username === u.username && <span className="badge bg-success">Logado</span>}
            </li>
          ))}
        </ul>

        <h3>Histórico de logins</h3>
        <ul className="list-group">
          {loggedUsers.length === 0 && <li className="list-group-item">Nenhum login registrado.</li>}
          {loggedUsers.map((l, i) => (
            <li key={i} className="list-group-item">
              <strong>{l.username}</strong> — {new Date(l.at).toLocaleString()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default UsersList
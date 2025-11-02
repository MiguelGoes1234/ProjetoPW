function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '96vw',
      minHeight: '80vh',
      textAlign: 'center'
    }}>
      <h1>404 - Página não encontrada</h1>
      <p>A página que você procura não existe.</p>
    </div>
  )
}

export default NotFound
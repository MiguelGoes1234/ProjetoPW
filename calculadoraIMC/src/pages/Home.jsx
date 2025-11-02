import imcCategorias from '../assets/imc-categorias.png'

function Home() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      width: '100%',
      minHeight: '70vh',
      margin: '24px 0',
      padding: '2rem'
    }}>
      <div style={{ flex: 1, maxWidth: '50vw', minWidth: '350px' }}>
        <h1 className="mb-3 fw-bold" style={{ color: '#3b82f6' }}>Bem-vindo à VitaCare</h1>
        <h3 className="mb-3" style={{ color: '#22c55e' }}>O que é IMC?</h3>
        <p>
          O Índice de Massa Corporal (IMC) é uma medida internacional usada para calcular se uma pessoa está dentro do peso ideal.
          Ele é calculado dividindo o peso (em kg) pela altura ao quadrado (em metros).
        </p>
        <h4 className="mt-4 mb-2" style={{ color: '#3b82f6' }}>Como calcular?</h4>
        <p>
          <strong>IMC = Peso (kg) / [Altura (m) x Altura (m)]</strong>
        </p>
        <h4 className="mt-4 mb-2" style={{ color: '#22c55e' }}>Por que é importante?</h4>
        <p>
          O IMC ajuda a identificar riscos à saúde relacionados ao peso, como obesidade ou desnutrição.
          No entanto, ele é apenas um indicador e não substitui uma avaliação médica completa.
        </p>
        <div className="alert alert-info mt-4">
          <strong>Atenção:</strong> O IMC é uma ferramenta de triagem e não substitui a consulta ao médico para uma avaliação detalhada da sua saúde.
        </div>
      </div>
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        minHeight: '400px'
      }}>
        <img
          src={imcCategorias}
          alt="Categorias de IMC"
          style={{
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            borderRadius: '24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            marginLeft: '100px' // Corrigido aqui!
          }}
        />
      </div>
    </div>
  )
}

export default Home
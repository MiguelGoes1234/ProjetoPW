import InputForm from '../components/InputForm'
import Result from '../components/Result'
import { useState } from 'react'
import imcCategorias from '../assets/imc-categorias.png'

function IMCPage() {
  const [imc, setImc] = useState(null)

  function calcularIMC(peso, altura) {
    const valorIMC = peso / (altura * altura)
    setImc(valorIMC)
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '96vw',
        minHeight: '80vh',
        background: '#e0f2fe',
        gap: '64px',
        borderRadius: '24px',
      }}
    >
      <div style={{ maxWidth: 500, minWidth: '350px', textAlign: 'center' }}>
        <h1
          className="calculadora-titulo"
          style={{
            fontSize: '2.5rem',
            color: '#3b82f6',
            marginBottom: '24px',
            fontWeight: 'bold'
          }}
        >
          Calculadora de IMC
        </h1>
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
          <InputForm onCalculate={calcularIMC} />
          <Result imc={imc} />
        </div>
      </div>
      <img
        src={imcCategorias}
        alt="Categorias de IMC"
        style={{
          width: '400px',
          height: 'auto',
          objectFit: 'contain',
          borderRadius: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}
      />
    </div>
  )
}

export default IMCPage
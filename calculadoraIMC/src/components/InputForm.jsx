import { useState } from 'react'

function InputForm({ onCalculate }) {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const pesoNum = parseFloat(peso.replace(',', '.'))
    const alturaNum = parseFloat(altura.replace(',', '.'))
    if (!pesoNum || !alturaNum) return
    onCalculate(pesoNum, alturaNum)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="calculadora-label" htmlFor="peso">
          Peso (kg)
        </label>
        <input
          id="peso"
          className="form-control calculadora-input"
          type="number"
          step="0.01"
          placeholder="Ex: 74"
          value={peso}
          onChange={e => setPeso(e.target.value)}
          required
        />
      </div>
      <div className="mb-4">
        <label className="calculadora-label" htmlFor="altura">
          Altura (m)
        </label>
        <input
          id="altura"
          className="form-control calculadora-input"
          type="number"
          step="0.01"
          placeholder="Ex: 1.76"
          value={altura}
          onChange={e => setAltura(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn calculadora-botao w-100 fw-semibold">
        Calcular
      </button>
    </form>
  )
}

export default InputForm
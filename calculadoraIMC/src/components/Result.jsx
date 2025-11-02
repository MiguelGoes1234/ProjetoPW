function getIMCClassification(imc) {
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc < 25) return 'Peso normal'
  if (imc < 30) return 'Sobrepeso'
  if (imc < 35) return 'Obesidade grau I'
  if (imc < 40) return 'Obesidade grau II'
  return 'Obesidade grau III'
}

function Result({ imc }) {
  if (imc == null) return null

  return (
    <div className="resultado-imc-container">
      <div>
        <strong>Seu IMC:</strong> {imc.toFixed(2)}
      </div>
      <div>
        <strong>{getIMCClassification(imc)}</strong>
      </div>
    </div>
  )
}

export default Result
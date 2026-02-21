import { useEffect, useState } from "react"
import { getCarros, criarAluguel } from "./services/api"
import "./App.css"

function App() {
  const [carros, setCarros] = useState([])

  useEffect(() => {
    async function carregar() {
      const lista = await getCarros()
      setCarros(lista)
    }

    carregar()
  }, [])

  async function alugar(id) {
    await criarAluguel(id)
    alert("Carro alugado!")
  }

  return (
    <div className="container">
      <h1>Locadora</h1>
      <h2>Lista de Carros</h2>

      {carros.map((carro) => (
        <div key={carro.id} className="card">
          <h3>{carro.marca}</h3>
          <p>Modelo: {carro.modelo}</p>
          <p>Ano: {carro.ano}</p>
          <button onClick={() => alugar(carro.id)}>
            Alugar
          </button>
        </div>
      ))}
    </div>
  )
}

export default App
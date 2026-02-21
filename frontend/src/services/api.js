const API_URL = "http://localhost:8000/api"

// 🔹 Buscar carros
export async function getCarros() {
  const response = await fetch(`${API_URL}/carros/`)
  const data = await response.json()
  return data.results
}

// 🔹 Criar aluguel
export async function criarAluguel(carroId) {
  const hoje = new Date()
  const futura = new Date()
  futura.setDate(hoje.getDate() + 7)

  const formatar = (data) => data.toISOString().split("T")[0]

  const response = await fetch(`${API_URL}/aluguels/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      carro_id: carroId,
      data_inicio: formatar(hoje),
      data_prevista_devolucao: formatar(futura),
      data_devolucao: null,
      ativo: true,
    }),
  })

  return await response.json()
}
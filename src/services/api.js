const API_URL = "http://localhost:5000/api"

function getHeaders() {
  const token = localStorage.getItem('token')
  return {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {})
  }
}



export async function loginUsuario(email, senha) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha })
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function cadastrarUsuario(nome, email, senha, telefone) {
  const response = await fetch(`${API_URL}/auth/cadastrar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha, telefone })
  })
  if (!response.ok) throw await response.json()
  return response.json()
}



export async function listarAnimais(status = "disponivel", q = "", filtrosExtra = {}) {
  const params = new URLSearchParams({ status })
  if (q) params.set("q", q)
  if (filtrosExtra.especie) params.set("especie", filtrosExtra.especie)
  if (filtrosExtra.raca) params.set("raca", filtrosExtra.raca)
  if (filtrosExtra.idadeMin !== "" && filtrosExtra.idadeMin != null) params.set("idade_min", filtrosExtra.idadeMin)
  if (filtrosExtra.idadeMax !== "" && filtrosExtra.idadeMax != null) params.set("idade_max", filtrosExtra.idadeMax)

  const response = await fetch(`${API_URL}/animais/?${params}`, {
    headers: getHeaders()
  })
  if (!response.ok) throw new Error("Erro ao listar animais")
  return response.json()
}

export async function cadastrarAnimal(dados) {
  const response = await fetch(`${API_URL}/animais/cadastrar`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(dados)
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function deletarAnimal(id) {
  const response = await fetch(`${API_URL}/animais/${id}`, {
    method: "DELETE",
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
}

export async function solicitarAdocao(animalId, dados) {
  const response = await fetch(`${API_URL}/animais/${animalId}/solicitar`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(dados)
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function cancelarSolicitacao(animalId) {
  const response = await fetch(`${API_URL}/animais/${animalId}/cancelar`, {
    method: "DELETE",
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
  return response.json()
}



export async function buscarPerfil() {
  const response = await fetch(`${API_URL}/perfil/`, {
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function editarPerfil(dados) {
  const response = await fetch(`${API_URL}/perfil/editar`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(dados)
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function aprovarSolicitacao(id) {
  const response = await fetch(`${API_URL}/perfil/solicitacao/aprovar/${id}`, {
    method: "POST",
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function recusarSolicitacao(id) {
  const response = await fetch(`${API_URL}/perfil/solicitacao/recusar/${id}`, {
    method: "POST",
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
  return response.json()
}



export async function buscarNotificacoes() {
  const response = await fetch(`${API_URL}/perfil/notificacoes`, {
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function marcarNotificacoesVistas() {
  const response = await fetch(`${API_URL}/perfil/notificacoes/marcar-vistas`, {
    method: "POST",
    headers: getHeaders()
  })
  if (!response.ok) throw await response.json()
  return response.json()
}
export async function editarAnimal(id, dados) {
  const response = await fetch(`${API_URL}/animais/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(dados)
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function atualizarFotoPerfil(foto) {
  const response = await fetch(`${API_URL}/perfil/foto`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ foto })
  })
  if (!response.ok) throw await response.json()
  return response.json()
}

export async function redefinirSenha(email, nova_senha, confirmar_senha) {
  const response = await fetch(`${API_URL}/auth/redefinir-senha`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, nova_senha, confirmar_senha })
  })
  if (!response.ok) throw await response.json()
  return response.json()
}
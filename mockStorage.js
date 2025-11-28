let clientes = [
  { id: 1, nome: "Ana Maria", telefone: "11999999999" },
  { id: 2, nome: "Carlos Souza", telefone: "11888888888" },
];

export async function getClientes() {
  return clientes;
}

export async function addCliente(cliente) {
  clientes.push({ id: Date.now(), ...cliente });
}

export async function deleteCliente(id) {
  clientes = clientes.filter((c) => c.id !== id);
}

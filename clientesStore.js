// utils/clientesStore.js

// Lista de clientes FAKE (inicial)
let clientes = [
  {
    id: 1,
    nome: "Ana Paula",
    telefone: "11987654321",
    cpf: "123.456.789-10",
    nascimento: "12/03/1990",
    email: "ana.paula@email.com",
  },
  {
    id: 2,
    nome: "Bruno Silva",
    telefone: "11999887766",
    cpf: "987.654.321-00",
    nascimento: "22/11/1988",
    email: "bruno.silva@email.com",
  },
  {
    id: 3,
    nome: "Carla Mendes",
    telefone: "11988776655",
    cpf: "321.654.987-00",
    nascimento: "05/07/1995",
    email: "carla.mendes@email.com",
  },
  {
    id: 4,
    nome: "Daniel Costa",
    telefone: "11987995511",
    cpf: "456.123.789-11",
    nascimento: "30/01/1986",
    email: "daniel.costa@email.com",
  },
  {
    id: 5,
    nome: "Fernanda Torres",
    telefone: "11981234567",
    cpf: "741.852.963-22",
    nascimento: "18/09/1993",
    email: "fernanda.torres@email.com",
  },
];

// Função para ordenar nomes alfabeticamente
function ordenar() {
  clientes.sort((a, b) => a.nome.localeCompare(b.nome));
}

// Export principal
export const clientesStore = {
  listar() {
    ordenar();
    return clientes;
  },

  adicionar(cliente) {
    const novo = {
      id: Date.now(),
      ...cliente,
    };
    clientes.push(novo);
    ordenar();
    return novo;
  },

  excluir(id) {
    clientes = clientes.filter((c) => c.id !== id);
    ordenar();
  },

  buscarPorId(id) {
    return clientes.find((c) => c.id === id);
  },

  atualizar(clienteAtualizado) {
    clientes = clientes.map((c) =>
      c.id === clienteAtualizado.id ? clienteAtualizado : c
    );
    ordenar();
  },
};

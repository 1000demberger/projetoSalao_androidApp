// utils/profissionaisStore.js

let profissionais = [
  {
    id: 1,
    nome: "Marcos Almeida",
    telefone: "11987654321",
    cpf: "123.456.789-10",
    nascimento: "10/02/1985",
    email: "marcos.almeida@email.com",
    porcentagemPagamento: 80,
    telefoneEmergencia: "11991112222",
  },
  {
    id: 2,
    nome: "Juliana Santos",
    telefone: "11999887766",
    cpf: "987.654.321-00",
    nascimento: "25/09/1990",
    email: "juliana.santos@email.com",
    porcentagemPagamento: 80,
    telefoneEmergencia: "11993334444",
  },
  {
    id: 3,
    nome: "Ricardo Moreira",
    telefone: "11988776655",
    cpf: "741.852.963-22",
    nascimento: "14/06/1992",
    email: "ricardo.moreira@email.com",
    porcentagemPagamento: 75,
    telefoneEmergencia: "11996667777",
  },
];

// Ordena por nome
function ordenar() {
  profissionais.sort((a, b) => a.nome.localeCompare(b.nome));
}

export const profissionaisStore = {
  listar() {
    ordenar();
    return profissionais;
  },

  adicionar(profissional) {
    const novo = {
      id: Date.now(),
      ...profissional,
    };
    profissionais.push(novo);
    ordenar();
    return novo;
  },

  excluir(id) {
    profissionais = profissionais.filter((p) => p.id !== id);
    ordenar();
  },

  buscarPorId(id) {
    return profissionais.find((p) => p.id === id);
  },

  atualizar(proAtualizado) {
    profissionais = profissionais.map((p) =>
      p.id === proAtualizado.id ? proAtualizado : p
    );
    ordenar();
  },
};

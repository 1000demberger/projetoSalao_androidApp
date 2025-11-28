// utils/servicosStore.js
let ultimoId = 5;

const servicosFake = [
  {
    id: 1,
    categoria: "cabelo",
    tipo: "curto",
    descricao: "corte",
    quantidade: 1,
    valor: 35.0,
  },
  {
    id: 2,
    categoria: "manicure",
    tipo: "único",
    descricao: "unha simples",
    quantidade: 1,
    valor: 25.0,
  },
  {
    id: 3,
    categoria: "pedicure",
    tipo: "único",
    descricao: "unha gel",
    quantidade: 1,
    valor: 55.0,
  },
  {
    id: 4,
    categoria: "depilação",
    tipo: "meia perna",
    descricao: "meia perna",
    quantidade: 1,
    valor: 40.0,
  },
  {
    id: 5,
    categoria: "sobrancelha",
    tipo: "único",
    descricao: "design",
    quantidade: 1,
    valor: 20.0,
  },
];

export const servicosStore = {
  lista: [...servicosFake],

  listar() {
    return [...this.lista];
  },

  adicionar(servico) {
    ultimoId++;
    this.lista.push({ id: ultimoId, ...servico });
  },

  buscarPorId(id) {
    return this.lista.find((s) => s.id === id);
  },

  atualizar(servico) {
    const index = this.lista.findIndex((s) => s.id === servico.id);
    if (index !== -1) this.lista[index] = { ...servico };
  },

  excluir(id) {
    this.lista = this.lista.filter((s) => s.id !== id);
  },
};

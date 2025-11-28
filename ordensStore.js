// utils/ordensStore.js

let ordens = [
  {
    id: 1,
    cliente: "Ana Souza",
    profissional: "Marcela Torres",
    servico: "Corte Feminino",
    data: "12/02/2025",
    hora: "14:00",
    valor: "80,00",
    status: "Aberta",
  },
  {
    id: 2,
    cliente: "Carlos Silva",
    profissional: "João Pereira",
    servico: "Barba + Cabelo",
    data: "15/02/2025",
    hora: "16:00",
    valor: "60,00",
    status: "Concluída",
  },
  {
    id: 3,
    cliente: "Juliana Rocha",
    profissional: "Vanessa Lima",
    servico: "Unha Gel",
    data: "10/02/2025",
    hora: "13:30",
    valor: "75,00",
    status: "Em andamento",
  }
];

export const ordensStore = {
  listar() {
    return ordens.sort((a, b) => a.data.localeCompare(b.data));
  },

  adicionar(nova) {
    nova.id = ordens.length + 1;
    ordens.push(nova);
  },

  editar(id, dados) {
    const idx = ordens.findIndex(o => o.id === id);
    if (idx >= 0) ordens[idx] = { ...ordens[idx], ...dados };
  },

  remover(id) {
    ordens = ordens.filter(o => o.id !== id);
  },

  buscar(id) {
    return ordens.find(o => o.id === id);
  }
};

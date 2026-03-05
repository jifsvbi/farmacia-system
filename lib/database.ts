export const db = {

  usuarios: [
    { id: 1, nome: "Carlos", email: "gerente@farmacia.com", senha: "123", perfil: "gerente" },
    { id: 2, nome: "Maria", email: "farmaceutico@farmacia.com", senha: "123", perfil: "farmaceutico" },
    { id: 3, nome: "João", email: "funcionario@farmacia.com", senha: "123", perfil: "funcionario" }
  ],

  fabricantes: [
    { id: 1, nome: "EMS" },
    { id: 2, nome: "Neo Química" }
  ],

  medicamentos: [
    {
      id: 1,
      nome: "Dipirona",
      fabricanteId: 1,
      unidade: "mg",
      composicao: "Dipirona Sódica"
    },
    {
      id: 2,
      nome: "Paracetamol",
      fabricanteId: 2,
      unidade: "mg",
      composicao: "Paracetamol"
    }
  ],

  lotes: [
    {
      id: 1,
      medicamentoId: 1,
      lote: "A123",
      validade: "2026-01-10",
      quantidade: 40
    }
  ],

  ubs: [],
  medicos: [],
  receitas: []
};